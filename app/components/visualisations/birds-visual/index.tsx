'use client';
import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { clampPosition, clampSpeed } from './utils';
import { BirdData, Repulsor, Mode } from './simulation/types';
import { 
  createBirdSimulation, 
  updateBirdAngle, 
  defaultSimulationConfig
} from './simulation/simulation';
import { SHOULD_SHOW_CTRLS } from './constants';
import './bird/bird.css';

type BirdSimulation = ReturnType<typeof createBirdSimulation>;

const applyModeForces = (
  sim: BirdSimulation,
  birds: BirdData[],
  mode: Mode,
  dimensions: { w: number; h: number },
  restart: boolean
) => {
  const { w, h } = dimensions;
  const cy = h / 2;
  const fieldCenterX = w * 0.47;
  
  // Calculate three horizontal centers with a restrained leftward field bias.
  const getCenterX = (colorGroup: 'blue' | 'orange' | 'purple' | undefined) => {
    if (colorGroup === 'blue') return w * 0.2;
    if (colorGroup === 'orange') return fieldCenterX;
    if (colorGroup === 'purple') return w * 0.79;
    return fieldCenterX;
  };

  const fx = sim.force('x') as d3.ForceX<BirdData>;
  const fy = sim.force('y') as d3.ForceY<BirdData>;
  const fr = sim.force('radial') as d3.ForceRadial<BirdData>;

  // Defaults: off
  fx.strength(0);
  fy.strength(0);
  fr.strength(0);

  if (mode === 'chaos') {
    // Set random target positions for smooth transition across entire space
    const margin = 40;
    birds.forEach(b => {
      b.slotX = margin + Math.random() * Math.max(0, w - margin * 2);
      b.slotY = margin + Math.random() * Math.max(0, h - margin * 2);
    });
    
    // Use very gentle forces to move birds to random positions
    fx.x((d) => d.slotX ?? fieldCenterX).strength(0.05);
    fy.y((d) => d.slotY ?? h / 2).strength(0.05);
    
    if (restart) {
      sim.alphaTarget(0.12); // Keep simulation gently warm during transition
      sim.alpha(0.08).restart(); // Very gentle boost
    }
    
    // Let forces naturally drift birds to their positions without sudden velocity changes
  } else {
    if (restart) {
      sim.alphaTarget(0.03); // Keep gently warm for continuous wander
    }
    
    if (mode === 'bunch') {
      // Each color group has its own center horizontally
      fx.x((d) => getCenterX(d.colorGroup)).strength((d) => {
        const rank = d.colorRank ?? 0;
        const t = 1 - (rank / 299); // 1 (lightest) to 0 (darkest) within group of 300
        return 0.01 + t * 0.04; // Range: 0.05 (light, weak pull) to 0.01 (dark, strong pull)
      });
      fy.y(cy).strength((d) => {
        const rank = d.colorRank ?? 0;
        const t = 1 - (rank / 299);
        return 0.01 + t * 0.04;
      });
    }

    if (mode === 'circle') {
      const radius = Math.min(w, h) * 0.28;
      
      // Calculate exact positions around three separate circles based on colorRank
      birds.forEach(b => {
        const rank = b.colorRank ?? 0;
        const angle = (rank / 300) * Math.PI * 2 - Math.PI / 2; // Start at top, clockwise
        const centerX = getCenterX(b.colorGroup);
        b.slotX = centerX + radius * Math.cos(angle);
        b.slotY = cy + radius * Math.sin(angle);
      });
      
      // Pull birds to their calculated circle positions
      fx.x((d) => d.slotX ?? getCenterX(d.colorGroup)).strength(0.05);
      fy.y((d) => d.slotY ?? cy).strength(0.05);
    }

    if (mode === 'line') {
      // Use pre-calculated colorRank for vertical positioning within each color group
      const margin = 40;
      const usable = Math.max(1, h - margin * 2);
      
      birds.forEach(b => {
        const rank = b.colorRank ?? 0;
        const t = rank / 299; // 0 to 1 within group of 300
        b.slotX = getCenterX(b.colorGroup);
        b.slotY = margin + t * usable;
      });
      
      fx.x((d) => d.slotX ?? getCenterX(d.colorGroup)).strength(0.042);
      fy.y((d) => d.slotY ?? cy).strength(0.035);
    }

    if (restart) {
      // Very gentle reheat on mode change for smooth ordered transitions
      sim.alpha(0.12).restart();
    }
  }
};

export default function BirdsVisual() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Mode state
  const [mode, setMode] = useState<Mode>('chaos');
  const [countdown, setCountdown] = useState(10);
  
  // Refs for D3 simulation (mutable, not triggering re-renders)
  const simRef = useRef<ReturnType<typeof createBirdSimulation> | null>(null);
  const birdsRef = useRef<BirdData[]>([]);
  const repulsorRef = useRef<Repulsor | null>(null);
  const dimensionsRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const modeRef = useRef<Mode>(mode); // Track current mode for RAF loop
  const isVisibleRef = useRef(false);
  const nextMicroDisturbanceAtRef = useRef<number | null>(null);
  const lastUserDisturbanceAtRef = useRef(0);

  // Create birds once (using useState to avoid useMemo impurity)
  const [initialBirds] = useState(() => {
    const birdsPerColor = 300;
    const colors: Array<'blue' | 'orange' | 'purple'> = ['blue', 'orange', 'purple'];
    
    return colors.flatMap((colorGroup, groupIndex) => 
      d3.range(birdsPerColor).map((i) => {
        const angle = Math.random() * Math.PI * 2;
        return {
          id: `bird-${colorGroup}-${i}`,
          index: groupIndex * birdsPerColor + i,
          colorGroup,
          x: 0,
          y: 0,
          vx: Math.cos(angle) * (Math.random() * 0.5),
          vy: Math.sin(angle) * (Math.random() * 0.5),
          size: 0.7 + Math.random() * 0.7,
          jitter: Math.random() * 0.1,
          angle: Math.random() * Math.PI * 2
        } as BirdData;
      })
    );
  });

  // Attractor force state (pulls birds to fill vacuum after repulsor expires)
  const attractorRef = useRef<Repulsor | null>(null);

  // Sync modeRef with mode state
  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  // Auto-cycle through modes with varying durations (first chaos only 5 seconds)
  useEffect(() => {
    const modeSequence: Mode[] = ['chaos', 'bunch', 'circle', 'line'];
    const modeDurations: Record<Mode, number> = {
      chaos: 10000,
      bunch: 15000,
      circle: 15000,
      line: 10000
    };
    let lastChangeTime = 0;
    let isFirstTransition = true;
    let currentModeIndex = 0;
    setCountdown(5); // First mode is 5 seconds
    
    const timer = d3.timer((elapsed) => {
      const timeInCurrentMode = elapsed - lastChangeTime;
      const currentMode = modeSequence[currentModeIndex];
      const modeDuration = isFirstTransition ? 5000 : modeDurations[currentMode];
      const secondsRemaining = Math.max(0, Math.ceil((modeDuration - timeInCurrentMode) / 1000));
      setCountdown(secondsRemaining);
      
      if (timeInCurrentMode >= modeDuration) {
        currentModeIndex = (currentModeIndex + 1) % modeSequence.length;
        setMode(modeSequence[currentModeIndex]);
        lastChangeTime = elapsed;
        isFirstTransition = false;
        const nextDuration = modeDurations[modeSequence[currentModeIndex]];
        setCountdown(Math.ceil(nextDuration / 1000));
      }
    });

    return () => {
      timer.stop();
    };
  }, []);

  // Initialize and run D3 simulation (client-side only)
  useEffect(() => {
    const canvas = canvasRef.current;
    const containerEl = containerRef.current;
    if (!canvas || !containerEl) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let currentDpr = 0;

    // Get visible CSS-pixel drawing dimensions from the observed container.
    const getViewport = (entry?: ResizeObserverEntry) => {
      const contentBox = entry?.contentBoxSize;
      const boxSize = Array.isArray(contentBox) ? contentBox[0] : contentBox;
      if (boxSize && boxSize.inlineSize > 0 && boxSize.blockSize > 0) {
        return {
          w: Math.max(1, boxSize.inlineSize),
          h: Math.max(1, boxSize.blockSize)
        };
      }

      const rect = entry?.contentRect ?? containerEl.getBoundingClientRect();
      return { 
        w: Math.max(1, rect.width), 
        h: Math.max(1, rect.height) 
      };
    };

    const updateCanvasBuffer = (viewport: { w: number; h: number }) => {
      const dpr = window.devicePixelRatio || 1;
      const backingWidth = Math.max(1, Math.round(viewport.w * dpr));
      const backingHeight = Math.max(1, Math.round(viewport.h * dpr));
      const dimensionsChanged =
        Math.abs(dimensionsRef.current.w - viewport.w) > 0.5 ||
        Math.abs(dimensionsRef.current.h - viewport.h) > 0.5;
      const backingChanged =
        canvas.width !== backingWidth ||
        canvas.height !== backingHeight;
      const dprChanged = currentDpr !== dpr;

      if (!dimensionsChanged && !backingChanged && !dprChanged) {
        return false;
      }

      dimensionsRef.current = viewport;
      currentDpr = dpr;

      if (backingChanged) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return true;
    };

    updateCanvasBuffer(getViewport());
    const { w, h } = dimensionsRef.current;

    // Initialize birds only once
    if (birdsRef.current.length === 0) {
      birdsRef.current = initialBirds.map(b => ({
        ...b,
        x: Math.random() * w,
        y: Math.random() * h
      }));
    }

    const birds = birdsRef.current;

    // Legacy group names are preserved for the existing simulation layout.
    const systemBlueScale = d3.scaleSequential(d => d3.interpolateRgb('#17243A', '#2F6FAD')(d)).domain([0.3, 1]);
    const warmSignalScale = d3.scaleSequential(d => d3.interpolateRgb('#8F6D2A', '#D7A947')(d)).domain([0.3, 1]);
    const mistFieldScale = d3.scaleSequential(d => d3.interpolateRgb('#6D8796', '#A8BBC2')(d)).domain([0.3, 1]);

    // Assign colors based on color group
    birds.forEach(bird => {
      const randomValue = Math.random() * 0.7 + 0.3;
      if (bird.colorGroup === 'blue') {
        bird.color = systemBlueScale(randomValue);
      } else if (bird.colorGroup === 'orange') {
        bird.color = warmSignalScale(randomValue);
      } else if (bird.colorGroup === 'purple') {
        bird.color = mistFieldScale(randomValue);
      }
    });

    const visualProfileByGroup: Record<'blue' | 'orange' | 'purple', {
      alpha: [number, number];
      radius: [number, number];
    }> = {
      blue: {
        alpha: [0.46, 0.62],
        radius: [4.8, 6.4]
      },
      orange: {
        alpha: [0.24, 0.34],
        radius: [3.2, 4.4]
      },
      purple: {
        alpha: [0.18, 0.28],
        radius: [3.8, 5.4]
      }
    };

    const getBirdVisualProfile = (bird: BirdData) => {
      const profile = visualProfileByGroup[bird.colorGroup ?? 'blue'];
      const sizeT = Math.min(1, Math.max(0, ((bird.size ?? 1) - 0.7) / 0.7));
      return {
        alpha: profile.alpha[0] + (profile.alpha[1] - profile.alpha[0]) * sizeT,
        radius: profile.radius[0] + (profile.radius[1] - profile.radius[0]) * sizeT
      };
    };

    // Calculate color brightness and assign colorRank within each color group
    const getColorBrightness = (color: string | undefined) => {
      if (!color) return 0.5;
      const rgb = d3.color(color);
      if (!rgb) return 0.5;
      // Use appropriate channel based on color group
      const rgbColor = d3.rgb(rgb);
      return rgbColor.r + rgbColor.g + rgbColor.b; // Total brightness
    };

    // Group birds by color and assign colorRank within each group
    const colorGroups = d3.group(birds, d => d.colorGroup ?? 'blue');
    colorGroups.forEach((groupBirds) => {
      const sorted = [...groupBirds].sort((a, b) => 
        getColorBrightness(a.color) - getColorBrightness(b.color)
      );
      sorted.forEach((bird, idx) => {
        bird.colorRank = idx;
      });
    });

    // Create simulation with positional forces
    const simulation = createBirdSimulation(birds, defaultSimulationConfig);
    simRef.current = simulation;

    // Add positional forces for modes
    const fieldCenterX = w * 0.47;
    const forceX = d3.forceX<BirdData>(fieldCenterX).strength(0);
    const forceY = d3.forceY<BirdData>(h / 2).strength(0);
    const radial = d3.forceRadial<BirdData>(Math.min(w, h) * 0.28, fieldCenterX, h / 2).strength(0);

    simulation
      .force('x', forceX)
      .force('y', forceY)
      .force('radial', radial);

    const scheduleNextMicroDisturbance = (now: number, minDelay: number, maxDelay: number) => {
      nextMicroDisturbanceAtRef.current = now + d3.randomUniform(minDelay, maxDelay)();
    };

    const pickMicroDisturbanceOrigin = (W: number, H: number) => {
      const zones = [
        { x: 0.56, y: 0.5, weight: 0.42, spreadX: 0.13, spreadY: 0.16 },
        { x: 0.46, y: 0.56, weight: 0.24, spreadX: 0.14, spreadY: 0.14 },
        { x: 0.66, y: 0.54, weight: 0.22, spreadX: 0.11, spreadY: 0.13 },
        { x: 0.52, y: 0.4, weight: 0.12, spreadX: 0.12, spreadY: 0.11 }
      ];
      const roll = Math.random();
      let cumulative = 0;
      const selected = zones.find(zone => {
        cumulative += zone.weight;
        return roll <= cumulative;
      }) ?? zones[0];

      const xRatio = selected.x + d3.randomNormal(0, selected.spreadX / 2.5)();
      const yRatio = selected.y + d3.randomNormal(0, selected.spreadY / 2.5)();

      return {
        x: Math.min(W * 0.82, Math.max(W * 0.18, W * xRatio)),
        y: Math.min(H * 0.78, Math.max(H * 0.2, H * yRatio))
      };
    };

    const triggerMicroDisturbance = (now: number) => {
      const { w: W, h: H } = dimensionsRef.current;
      const origin = pickMicroDisturbanceOrigin(W, H);

      repulsorRef.current = {
        x: origin.x,
        y: origin.y,
        radius: Math.min(W, H) * d3.randomUniform(0.2, 0.34)(),
        strength: d3.randomUniform(1.8, 3.2)(),
        until: now + d3.randomUniform(560, 760)()
      };

      simulation.alpha(d3.randomUniform(0.28, 0.42)()).restart();
    };

    // Tick handler with all updates
    simulation.on('tick', () => {
      const now = performance.now();
      const { w: W, h: H } = dimensionsRef.current;

      // Apply wander force with mode-dependent strength
      const wanderStrengths: Record<Mode, number> = {
        chaos: 0.24,    // Full wander
        circle: 0.24,   // Same as chaos for testing
        bunch: 0.24,    // Same as chaos for testing
        line: 0.24      // Same as chaos for testing
      };
      
      const currentWanderStrength = wanderStrengths[modeRef.current];
      
      // Apply scaled wander force
      if (currentWanderStrength > 0) {
        birdsRef.current.forEach(bird => {
          bird.vx = (bird.vx ?? 0) + (Math.random() * 2 - 1) * currentWanderStrength;
          bird.vy = (bird.vy ?? 0) + (Math.random() * 2 - 1) * currentWanderStrength;
        });
      }

      // Check if repulsor is active
      const rep = repulsorRef.current;
      const repActive = rep && now < rep.until;
      
      // Check if attractor is active
      const attr = attractorRef.current;
      const attrActive = attr && now < attr.until;

      // Update each bird
      birdsRef.current.forEach(bird => {
        // Apply position clamping (soft containment)
        clampPosition(bird, W, H, defaultSimulationConfig.positionPadding);

        // Apply speed clamping to normal movement (before repulsor/attractor)
        clampSpeed(bird, defaultSimulationConfig.maxSpeed);

        // Apply click repulsor if active (unclamped for explosive effect)
        if (repActive && rep) {
          const dx = (bird.x ?? 0) - rep.x;
          const dy = (bird.y ?? 0) - rep.y;
          const dist2 = dx * dx + dy * dy;
          const r2 = rep.radius * rep.radius;
          
          if (dist2 > 0.0001 && dist2 < r2) {
            const dist = Math.sqrt(dist2);
            const falloff = 1 - dist / rep.radius;
            const push = rep.strength * falloff;
            bird.vx = (bird.vx ?? 0) + (dx / dist) * push;
            bird.vy = (bird.vy ?? 0) + (dy / dist) * push;
          }
        }
        
        // Apply attractor if active (pulls birds to fill vacuum)
        if (attrActive && attr) {
          const dx = (bird.x ?? 0) - attr.x;
          const dy = (bird.y ?? 0) - attr.y;
          const dist2 = dx * dx + dy * dy;
          const r2 = attr.radius * attr.radius;
          
          if (dist2 > 0.0001 && dist2 < r2) {
            const dist = Math.sqrt(dist2);
            const falloff = 1 - dist / attr.radius;
            const pull = attr.strength * falloff;
            // Negative force = attraction (pull toward center)
            bird.vx = (bird.vx ?? 0) - (dx / dist) * pull;
            bird.vy = (bird.vy ?? 0) - (dy / dist) * pull;
          }
        }

        // Update angle with stability threshold
        const updated = updateBirdAngle(bird);
        bird.angle = updated.angle;
      });

      // Clear expired repulsor and create attractor
      if (rep && !repActive) {
        // Mode-dependent attractor strength
        const attractorStrengths: Record<Mode, number> = {
          chaos: 0.5,   // Gentle pull to fill vacuum in chaos
          circle: 0.4,  // Gentle pull for circle formation
          bunch: 0.05,  // Very weak (already has centering forces)
          line: 0.03    // Minimal (already has positional forces)
        };
        
        // Create attractor at same position as expired repulsor
        attractorRef.current = {
          x: rep.x,
          y: rep.y,
          radius: rep.radius * 1.2, // Slightly wider pull area
          strength: attractorStrengths[modeRef.current],
          until: now + 1200 // 1.2s duration
        };
        
        repulsorRef.current = null;
      }
      
      // Clear expired attractor
      if (attr && !attrActive) {
        attractorRef.current = null;
      }

      if (
        isVisibleRef.current &&
        nextMicroDisturbanceAtRef.current !== null &&
        now >= nextMicroDisturbanceAtRef.current &&
        !repulsorRef.current &&
        !attractorRef.current &&
        now - lastUserDisturbanceAtRef.current > 12000
      ) {
        triggerMicroDisturbance(now);
        scheduleNextMicroDisturbance(now, 6000, 9000);
      }

      // Render to canvas
      ctx.clearRect(0, 0, W, H);
      
      birdsRef.current.forEach(bird => {
        const visual = getBirdVisualProfile(bird);
        ctx.globalAlpha = visual.alpha;
        ctx.fillStyle = bird.color ?? '#39A6A3';
        ctx.beginPath();
        ctx.arc(bird.x ?? 0, bird.y ?? 0, visual.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    });

    // Click interaction
    const handlePointerDown = (ev: PointerEvent) => {
      const { w: W, h: H } = dimensionsRef.current;
      const rect = canvas.getBoundingClientRect();
      const local = {
        x: ev.clientX - rect.left,
        y: ev.clientY - rect.top
      };

      // Random radius and strength on each click
      const baseRadius = Math.min(W, H) * 0.18;
      const baseStrength = 2.8;
      
      // Range: 1/5 to 5x base values
      const minRadius = baseRadius * 0.2;
      const maxRadius = Math.min(baseRadius * 5, Math.min(W, H) * 0.95); // Cap at 95% of container
      const minStrength = baseStrength * 0.2; // 0.56
      const maxStrength = 30;
      
      // Use D3 random to generate values
      const randomRadius = d3.randomUniform(minRadius, maxRadius)();
      const randomStrength = d3.randomUniform(minStrength, maxStrength)();
      const now = performance.now();

      lastUserDisturbanceAtRef.current = now;
      scheduleNextMicroDisturbance(now, 12000, 18000);

      repulsorRef.current = {
        x: local.x,
        y: local.y,
        radius: randomRadius,
        strength: randomStrength,
        until: now + 700
      };

      // Reheat simulation to give forces energy to return birds
      // Circle mode needs more heat due to radial force complexity
      const reheatAlpha = modeRef.current === 'circle' ? 1.0 : 0.6;
      simulation.alpha(reheatAlpha);
    };

    canvas.addEventListener('pointerdown', handlePointerDown);

    // Resize handler
    const resizeObserver = new ResizeObserver((entries) => {
      const didResize = updateCanvasBuffer(getViewport(entries[0]));
      if (!didResize) return;

      applyModeForces(
        simulation,
        birdsRef.current,
        modeRef.current,
        dimensionsRef.current,
        false
      );
      simulation.alpha(0.4).restart();
    });
    resizeObserver.observe(containerEl);

    // Start simulation
    simulation.alpha(1).restart();

    // Pause simulation when off-screen for performance
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const isVisible = entries[0].isIntersecting;
        isVisibleRef.current = isVisible;
        
        if (isVisible) {
          // Resume simulation when scrolled back into view
          if (nextMicroDisturbanceAtRef.current === null) {
            scheduleNextMicroDisturbance(performance.now(), 3000, 5000);
          }
          simulation.restart();
        } else {
          // Pause simulation when off-screen
          nextMicroDisturbanceAtRef.current = null;
          simulation.stop();
        }
      },
      { threshold: 0.1 } // Trigger when 10% visible
    );

    intersectionObserver.observe(canvas);

    // Cleanup
    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      nextMicroDisturbanceAtRef.current = null;
      simulation.stop();
      simRef.current = null;
    };
  }, [initialBirds]); // Only run once on mount

  // Mode switching effect: updates force strengths/targets
  useEffect(() => {
    const sim = simRef.current;
    if (!sim) return;

    applyModeForces(sim, birdsRef.current, mode, dimensionsRef.current, true);
  }, [mode]);

  return (
    <div 
      ref={containerRef} 
      style={{ 
        width: '100%', 
        height: '100%', 
        overflow: 'visible',
        position: 'relative',
        border: 'none'
      }}
    >
      {/* Countdown timer display */}
      <div style={{
        display: 'none',
        position: 'absolute',
        bottom: 20,
        left: '50%',
        transform: 'translateX(-50%)',
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '12px 24px',
        borderRadius: 8,
        border: '2px solid #39A6A3',
        zIndex: 10,
        fontFamily: 'var(--font-montserrat)',
        fontSize: 18,
        fontWeight: 600,
        color: '#1B2A49',
        textAlign: 'center',
        minWidth: 200
      }}>
        <div style={{ textTransform: 'capitalize', marginBottom: 4 }}>
          {mode}
        </div>
        <div style={{ fontSize: 24, color: '#39A6A3' }}>
          {countdown}s
        </div>
      </div>

      {/* Mode selection buttons */}
      <div style={{ 
        position: 'absolute', 
        top: 12, 
        left: 12, 
        display: SHOULD_SHOW_CTRLS ? 'flex' : 'none', 
        gap: 8, 
        zIndex: 10 
      }}>
        {(['chaos', 'bunch', 'circle', 'line'] as Mode[]).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            style={{
              padding: '6px 10px',
              borderRadius: 8,
              border: '1px solid #ccc',
              background: mode === m ? '#2C3E50' : '#fff',
              color: mode === m ? '#fff' : '#2C3E50',
              cursor: 'pointer',
              fontWeight: mode === m ? 600 : 400,
              transition: 'all 0.2s'
            }}
          >
            {m}
          </button>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          touchAction: 'none',
          cursor: 'pointer'
        }}
      />
      
      <div className="hero-birds-label">
        disturb the system
      </div>
      <style>{`
        .hero-birds-label {
          position: absolute;
          bottom: -30px;
          left: 50%;
          transform: translateX(-50%);
          font-family: var(--font-roboto);
          font-size: 14px;
          font-weight: 400;
          color: rgba(27, 42, 73, 0.48);
          text-align: center;
          opacity: 0;
          white-space: nowrap;
          letter-spacing: 0.01em;
          animation:
            hero-birds-label-fade-in 1.1s ease-out 1.65s both,
            hero-birds-label-pulse 5.4s ease-out 2.75s infinite;
        }

        @media (max-width: 767px) and (orientation: portrait) {
          .hero-birds-label {
            top: -28px;
            bottom: auto;
          }
        }

        @keyframes hero-birds-label-fade-in {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 0.86;
          }
        }

        @keyframes hero-birds-label-pulse {
          0%,
          58% {
            opacity: 0.86;
            color: rgba(27, 42, 73, 0.48);
            text-shadow: none;
          }
          68% {
            opacity: 0.98;
            color: rgba(27, 42, 73, 0.64);
            text-shadow: 0 0 14px rgba(57, 166, 163, 0.12);
          }
          82% {
            opacity: 0.94;
            color: rgba(27, 42, 73, 0.58);
            text-shadow: 0 0 10px rgba(114, 136, 156, 0.1);
          }
          100% {
            opacity: 0.86;
            color: rgba(27, 42, 73, 0.48);
            text-shadow: none;
          }
        }
      `}</style>
    </div>
  );
}
