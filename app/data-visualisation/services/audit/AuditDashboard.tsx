'use client';

import type { JSX } from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import Toast from '@/app/common/components/Toast';
import { auditData } from './sampleAuditData';

type SolutionType = 'quick' | 'structural';
type SolutionStatus = 'todo' | 'inProgress' | 'done';
type ArchiveFilter = 'all' | 'active' | 'archived';
type AuditSection = 'principles' | 'whatWorksWell' | 'evenBetterIf';
type PlaceholderSectionType = 'principles' | 'whatWorksWell';

interface AuditSolution {
  id: string;
  type: SolutionType;
  effort: number;
  summary: string;
  detail: string;
  status: SolutionStatus;
}

interface AuditCardData {
  id: string;
  title: string;
  description: string;
  severity: number;
  categories: string[];
  archived: boolean;
  solutions: AuditSolution[];
}

interface AuditCardProps {
  card: AuditCardData;
  archiveFilter: ArchiveFilter;
  onStatusChange: (cardId: string, solutionId: string, status: SolutionStatus) => void;
  onArchiveToggle: (cardId: string) => void;
  onImageClick: () => void;
}

interface SolutionViewerProps {
  cardId: string;
  solutions: AuditSolution[];
  onStatusChange: (cardId: string, solutionId: string, status: SolutionStatus) => void;
  onImageClick: () => void;
}

interface SolutionPanelProps {
  solution: AuditSolution;
  onStatusChange: (status: SolutionStatus) => void;
  onImageClick: () => void;
}

interface StatusControlProps {
  value: SolutionStatus;
  onChange: (status: SolutionStatus) => void;
}

interface CategoryTagsProps {
  categories: string[];
}

interface PlaceholderSectionProps {
  section: PlaceholderSectionType;
  onImageClick?: () => void;
}

const COMPANY_NAME = 'Northstar Analytics Ltd';
const CARD_DESCRIPTION_MAX_LENGTH = 110;

const STATUS_LABELS: Record<SolutionStatus, string> = {
  todo: 'Todo',
  inProgress: 'In Progress',
  done: 'Done',
};

const FILTER_OPTIONS: Array<{ value: ArchiveFilter; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'archived', label: 'Archived' },
];

const SECTION_OPTIONS: Array<{ value: AuditSection; label: string }> = [
  { value: 'whatWorksWell', label: 'What works well' },
  { value: 'evenBetterIf', label: 'Even better if' },
  { value: 'principles', label: 'Visualisation principles' },
];

const SECTION_DESCRIPTIONS: Record<AuditSection, string> = {
  principles: 'A practical set of visualisation principles grounded in visual perception, statistical thinking, and data literacy — these can be tailored to your product and adapted as your team evolves.',
  whatWorksWell: 'Examples of strong visualisation practice in your product, with clear explanations of why they work.',
  evenBetterIf: 'Targeted action points to improve clarity, usability, and overall understanding of your product.'
};

const STATUS_OPTIONS: SolutionStatus[] = ['todo', 'inProgress', 'done'];

const BADGE_BASE_STYLES =
  'inline-flex h-6 min-w-[5.75rem] items-center justify-center rounded-full px-2.5 text-[10px] whitespace-nowrap';

const getImpactBadgeStyles = (impact: number): string => {
  switch (impact) {
    case 1: return 'bg-orange-50 text-orange-400 border border-orange-100 font-semibold';
    case 2: return 'bg-orange-100 text-orange-500 border border-orange-200 font-semibold';
    case 3: return 'bg-orange-200 text-orange-600 border border-orange-300 font-semibold';
    case 4: return 'bg-orange-400 text-white border border-orange-400 font-semibold';
    case 5: return 'bg-orange-600 text-white border border-orange-600 font-bold';
    default: return 'bg-orange-50 text-orange-200 border border-orange-100 font-semibold';
  }
};

const getEffortBadgeStyles = (effort: number): string => {
  switch (effort) {
    case 1: return 'bg-blue-50 text-blue-400 font-medium';
    case 2: return 'bg-blue-100 text-blue-500 font-medium';
    case 3: return 'bg-blue-200 text-blue-600 font-medium';
    case 4: return 'bg-blue-300 text-white font-medium';
    case 5: return 'bg-blue-500 text-white font-medium';
    default: return 'bg-blue-50 text-blue-400 font-medium';
  }
};

const getEffortDotStyles = (effort: number): string => {
  switch (effort) {
    case 1: return 'bg-blue-200';
    case 2: return 'bg-blue-300';
    case 3: return 'bg-blue-400';
    case 4: return 'bg-blue-500';
    case 5: return 'bg-blue-600';
    default: return 'bg-blue-300';
  }
};

const getEffortRange = (solutions: AuditSolution[]): { label: string; styles: string } => {
  if (solutions.length === 0) {
    return {
      label: 'Effort n/a',
      styles: getEffortBadgeStyles(3),
    };
  }

  const effortValues = solutions.map((solution) => solution.effort);
  const minEffort = Math.min(...effortValues);
  const maxEffort = Math.max(...effortValues);
  const label = minEffort === maxEffort ? `Effort ${minEffort}` : `Effort ${minEffort} - ${maxEffort}`;

  return {
    label,
    styles: getEffortBadgeStyles(maxEffort),
  };
};

const truncateDescription = (description: string, maxLength: number): string => {
  if (description.length <= maxLength) {
    return description;
  }

  return `${description.slice(0, maxLength).trimEnd()}...`;
};

const PLACEHOLDER_SECTION_DATA: Record<PlaceholderSectionType, { items: Array<{ id: number; title: string; description: string }> }> = {
  principles: {
    items: [
      { id: 1, title: 'Clarity over complexity', description: 'Visualisations should make data easier to understand, not harder. Remove all non-essential elements from the display.' },
      { id: 2, title: 'Purposeful use of colour', description: 'Colour must encode meaning. Never use colour as decoration alone — ensure it guides attention toward key insights.' },
      { id: 3, title: 'Consistent encoding', description: 'The same visual variable should always represent the same type of information across all charts and views in a dashboard.' },
      { id: 4, title: 'Appropriate chart selection', description: 'Choose the chart type that best represents the data structure and the question being answered.' },
      { id: 5, title: 'Accessible contrast ratios', description: 'All text and visual elements must meet WCAG AA contrast requirements for legibility across all user groups.' },
      { id: 6, title: 'Guided narrative flow', description: 'Structure dashboards to lead the viewer from summary to detail, using visual hierarchy to set reading order.' },
      { id: 7, title: 'Data-ink ratio discipline', description: 'Maximise the proportion of ink used to represent data. Eliminate chart junk, gridlines, and decorative elements.' },
      { id: 8, title: 'Contextualised metrics', description: 'Raw numbers are rarely meaningful alone. Always provide benchmarks, targets, or comparators to add context.' },
    ],
  },
  whatWorksWell: {
    items: [
      { id: 1, title: 'Strong typographic hierarchy', description: 'Headings, subheadings, and labels are clearly differentiated in size and weight, aiding scan-ability.' },
      { id: 2, title: 'Consistent layout structure', description: 'The dashboard follows a predictable grid layout that helps users build a mental model quickly.' },
      { id: 3, title: 'Effective use of summary KPIs', description: 'Key metrics are surfaced prominently, giving users immediate orientation on performance at a glance.' },
      { id: 4, title: 'Well-labelled axes and legends', description: 'Chart axes are clearly labelled with units, making it easy to interpret the scale and context of data.' },
      { id: 5, title: 'Logically placed interactive filters', description: 'Filter controls are positioned near the content they affect, reducing cognitive load for users.' },
      { id: 6, title: 'Appropriate use of whitespace', description: 'Adequate spacing between components prevents the dashboard from feeling cluttered or overwhelming.' },
      { id: 7, title: 'Restrained colour palette', description: 'The number of distinct colours used is minimal, reducing noise and making categorical differences clearer.' },
      { id: 8, title: 'Clear visual grouping of related content', description: 'Related charts and metrics are visually grouped using containers or proximity, reducing confusion.' },
    ],
  },
};

const CONFIDENTIALITY_MESSAGE = 'Images from this client\'s product are not displayed here for confidentiality';

export function AuditDashboard(): JSX.Element {
  const [cards, setCards] = useState<AuditCardData[]>(() => auditData as AuditCardData[]);
  const [archiveFilter, setArchiveFilter] = useState<ArchiveFilter>('all');
  const [activeSection, setActiveSection] = useState<AuditSection>('whatWorksWell');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleImageClick = useCallback((): void => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToastMessage(CONFIDENTIALITY_MESSAGE);
    toastTimerRef.current = setTimeout(() => setToastMessage(null), 3500);
  }, []);

  useEffect(() => {
    return (): void => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const visibleCards = useMemo(() => {
    const filteredCards = cards.filter((card) => {
      if (archiveFilter === 'active') {
        return !card.archived;
      }

      if (archiveFilter === 'archived') {
        return card.archived;
      }

      return true;
    });

    return [...filteredCards].sort((cardA, cardB) => cardB.severity - cardA.severity);
  }, [cards, archiveFilter]);

  const handleStatusChange = useCallback(
    (cardId: string, solutionId: string, status: SolutionStatus): void => {
      setCards((previousCards) =>
        previousCards.map((card) => {
          if (card.id !== cardId) {
            return card;
          }

          return {
            ...card,
            solutions: card.solutions.map((solution) =>
              solution.id === solutionId ? { ...solution, status } : solution,
            ),
          };
        }),
      );
    },
    [],
  );

  const handleArchiveToggle = useCallback((cardId: string): void => {
    setCards((previousCards) =>
      previousCards.map((card) =>
        card.id === cardId ? { ...card, archived: !card.archived } : card,
      ),
    );
  }, []);

  return (
    <>
      <div className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center">
        <Toast
          message={toastMessage}
          subMessage="All cards come with at least one screenshot or video to visually demonstrate what is being referred to."
        />
      </div>
      <section className="mt-10">
      <hr className="border-t border-slate-200 mb-6" />

      <div className="mb-5">
        <h2 className="font-heading text-base font-bold uppercase tracking-[0.2em] text-navy leading-tight">
          {COMPANY_NAME}
          <span className="font-normal normal-case tracking-normal text-slate-400 text-xs ml-1.5">(not real name)</span>
        </h2>
      </div>

      <nav className="flex gap-6 border-b border-slate-200 mb-6">
        {SECTION_OPTIONS.map((option) => {
          const isActive = option.value === activeSection;

          return (
            <button
              key={option.value}
              type="button"
              className={`pb-3 text-sm font-medium transition-colors border-b-2 -mb-px ${
                isActive
                  ? 'text-navy border-navy'
                  : 'text-slate-400 border-transparent hover:text-slate-600 hover:border-slate-300'
              }`}
              onClick={(): void => setActiveSection(option.value)}
            >
              {option.label}
            </button>
          );
        })}
      </nav>

      <p className="font-body text-[13px] text-slate-500 italic mt-10 mb-10">{SECTION_DESCRIPTIONS[activeSection]}</p>

      {activeSection === 'evenBetterIf' && (
        <>
          <div className="flex flex-wrap items-center justify-end gap-2 mb-4 -mt-10">
            {FILTER_OPTIONS.map((option) => {
              const isActive = option.value === archiveFilter;

              return (
                <button
                  key={option.value}
                  type="button"
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-navy text-white'
                      : 'bg-white text-navy border border-navy/20 hover:bg-navy/5'
                  }`}
                  onClick={(): void => setArchiveFilter(option.value)}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-2 md:gap-2 lg:gap-2 md:grid-cols-2 xl:grid-cols-3">
            {visibleCards.map((card) => (
              <AuditCard
                key={card.id}
                card={card}
                archiveFilter={archiveFilter}
                onStatusChange={handleStatusChange}
                onArchiveToggle={handleArchiveToggle}
                onImageClick={handleImageClick}
              />
            ))}
          </div>
        </>
      )}

      {(activeSection === 'principles' || activeSection === 'whatWorksWell') && (
        <PlaceholderSection
          section={activeSection}
          onImageClick={activeSection === 'whatWorksWell' ? handleImageClick : undefined}
        />
      )}

      <hr className="border-b border-slate-200 mt-8" />
    </section>
    </>
  );
}

function AuditCard({ card, archiveFilter, onStatusChange, onArchiveToggle, onImageClick }: AuditCardProps): JSX.Element {
  const [isExpanded, setIsExpanded] = useState(false);
  const effortRange = getEffortRange(card.solutions);
  const description = truncateDescription(card.description, CARD_DESCRIPTION_MAX_LENGTH);
  const showArchivedStyle = card.archived && archiveFilter === 'all';

  return (
    <article
      className={`self-start h-fit rounded-2xl bg-white border border-slate-200 shadow-sm p-3.5 transition-all ${
        showArchivedStyle ? 'grayscale' : ''
      }`}
    >
      <div className="flex items-start gap-3 min-h-14">
        <div className={`min-w-0 flex-1 ${showArchivedStyle ? 'opacity-60' : ''}`}>
          <div className="min-h-14">
            <h2 className="font-heading text-[15px] font-semibold text-navy leading-tight wrap-break-word">
              {card.title}
            </h2>
            <button
              type="button"
              className="inline-flex items-center mt-1 text-slate-300 hover:text-slate-400 transition-colors"
              aria-label="View image"
              onClick={onImageClick}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </button>
          </div>
        </div>

        <div className={`flex flex-col items-end gap-1.5 shrink-0 pt-0.5 ${showArchivedStyle ? 'opacity-40' : ''}` }>
          <span className={`${BADGE_BASE_STYLES} ${getImpactBadgeStyles(card.severity)}`}>
            Impact {card.severity}
          </span>

          <span className={`${BADGE_BASE_STYLES} ${effortRange.styles}`}>
            {effortRange.label}
          </span>
        </div>
      </div>

      <div className={showArchivedStyle ? 'opacity-40' : ''}>
        <p className="mt-3 font-body text-[12px] text-charcoal leading-5">
          {description}
        </p>

        <div className="mt-3">
          <CategoryTags categories={card.categories} />
        </div>

        {isExpanded && (
          <div className="mt-4 pt-4 border-t border-slate-200">
            <SolutionViewer cardId={card.id} solutions={card.solutions} onStatusChange={onStatusChange} onImageClick={onImageClick} />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-center justify-between">
        <button
          type="button"
          className={`inline-block text-xs font-semibold text-teal hover:text-teal ${showArchivedStyle ? 'opacity-40' : ''}`}
          onClick={(): void => setIsExpanded((previous) => !previous)}
        >
          {isExpanded ? 'Hide solutions' : 'View solutions'}
        </button>

        <button
          type="button"
          className="text-[10px] uppercase tracking-widest text-slate-400 hover:text-slate-600 font-body"
          onClick={(): void => onArchiveToggle(card.id)}
        >
          {card.archived ? 'Unarchive' : 'Archive'}
        </button>
      </div>
    </article>
  );
}

function SolutionViewer({ cardId, solutions, onStatusChange, onImageClick }: SolutionViewerProps): JSX.Element {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (solutions.length === 0) {
    return (
      <p className="font-body text-sm text-slate-500">
        No solutions available.
      </p>
    );
  }

  const visibleSolution = solutions[selectedIndex] ?? solutions[0];

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-4">
        {solutions.map((solution, index) => {
          const isActive = selectedIndex === index;

          return (
            <button
              key={`${solution.id}-${index}`}
              type="button"
              className={`px-2.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                isActive
                  ? 'bg-navy text-white border-navy'
                  : 'bg-white text-navy border-slate-300 hover:bg-slate-50'
              }`}
              onClick={(): void => setSelectedIndex(index)}
            >
              {solution.type === 'quick' ? 'Quick' : 'Structural'} {index + 1}
            </button>
          );
        })}
      </div>

      <SolutionPanel
        solution={visibleSolution}
        onStatusChange={(status): void => onStatusChange(cardId, visibleSolution.id, status)}
        onImageClick={onImageClick}
      />
    </div>
  );
}

function SolutionPanel({ solution, onStatusChange, onImageClick }: SolutionPanelProps): JSX.Element {
  return (
    <div className="rounded-xl bg-background border border-slate-200 p-3">
      <h3 className="font-heading text-[13px] font-semibold text-navy mb-1.5 wrap-break-word">
        {solution.summary}
      </h3>
      <button
        type="button"
        className="inline-flex items-center mb-2 text-slate-300 hover:text-slate-400 transition-colors"
        aria-label="View image"
        onClick={onImageClick}
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <polyline points="21 15 16 10 5 21" />
        </svg>
      </button>
      <p className="font-body text-[11px] text-charcoal leading-4.5 mb-2.5 wrap-break-word whitespace-normal">
        {solution.detail}
      </p>

      <div className="flex items-center gap-2 mb-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-wide text-slate-500">Effort</span>
        <div className="flex gap-1">
          {Array.from({ length: 5 }).map((_, index) => {
            const isFilled = index < solution.effort;

            return (
              <span
                key={index}
                className={`w-2.5 h-2.5 rounded-full ${
                  isFilled ? getEffortDotStyles(solution.effort) : 'bg-slate-200'
                }`}
              />
            );
          })}
        </div>
      </div>

      <StatusControl value={solution.status} onChange={onStatusChange} />
    </div>
  );
}

function StatusControl({ value, onChange }: StatusControlProps): JSX.Element {
  return (
    <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden">
      {STATUS_OPTIONS.map((status) => {
        const isActive = value === status;

        return (
          <button
            key={status}
            type="button"
            className={`px-2.5 py-1 text-[10px] font-semibold transition-colors ${
              isActive
                ? 'bg-teal text-white'
                : 'bg-white text-slate-600 hover:bg-slate-50'
            }`}
            onClick={(): void => onChange(status)}
          >
            {STATUS_LABELS[status]}
          </button>
        );
      })}
    </div>
  );
}

function CategoryTags({ categories }: CategoryTagsProps): JSX.Element {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {categories.map((category) => (
        <li key={category} className="text-[11px] px-2 py-1 rounded-full bg-teal/10 text-teal">
          {category}
        </li>
      ))}
    </ul>
  );
}

const PLACEHOLDER_IMAGE_SVG = (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <circle cx="8.5" cy="8.5" r="1.5" />
    <polyline points="21 15 16 10 5 21" />
  </svg>
);

const PLACEHOLDER_IMAGE_BASE_CLASSES = 'w-24 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-300 shrink-0 self-stretch';
const PLACEHOLDER_VIDEO_BASE_CLASSES = 'w-24 rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-400 shrink-0 self-stretch px-2 text-center';

function PlaceholderSection({ section, onImageClick }: PlaceholderSectionProps): JSX.Element {
  const { items } = PLACEHOLDER_SECTION_DATA[section];
  const isPrinciplesSection = section === 'principles';

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <div key={item.id} className="rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
          <h3 className="font-heading text-[14px] font-semibold text-navy mb-2 leading-tight">
            {item.title}
          </h3>
          <div className="flex items-stretch gap-3 min-h-20">
            {onImageClick ? (
              <button
                type="button"
                className={`${PLACEHOLDER_IMAGE_BASE_CLASSES} hover:text-slate-400 transition-colors`}
                aria-label="View image"
                onClick={onImageClick}
              >
                {PLACEHOLDER_IMAGE_SVG}
              </button>
            ) : (
              <div className={isPrinciplesSection ? PLACEHOLDER_VIDEO_BASE_CLASSES : PLACEHOLDER_IMAGE_BASE_CLASSES}>
                {isPrinciplesSection ? (
                  <>
                    <span className="mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-300 text-[10px]">
                      ▶
                    </span>
                    <span className="text-[10px] leading-tight">Tutorial coming soon</span>
                  </>
                ) : (
                  PLACEHOLDER_IMAGE_SVG
                )}
              </div>
            )}
            <p className="font-body text-[12px] text-charcoal leading-5 flex-1">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
