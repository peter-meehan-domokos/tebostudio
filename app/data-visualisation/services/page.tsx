import Link from "next/link";

export default function DataVisualisationServices() {
  return (
    <div className="min-h-screen bg-[#F9F9F9]">
      <main className="max-w-7xl mx-auto px-6 py-20">
        <Link 
          href="/data-visualisation"
          className="inline-block font-[family-name:var(--font-roboto)] text-[#39A6A3] hover:text-[#329d9a] mb-8"
        >
          ← Back to Data Visualisation
        </Link>
        
        <h1 className="font-[family-name:var(--font-montserrat)] font-bold text-5xl text-[#1B2A49] mb-6">
          Data Visualisation Services
        </h1>
        
        <p className="font-[family-name:var(--font-roboto)] text-xl text-[#333333] max-w-3xl">
          Bespoke visualisations and interactive tools, plus guidance on frontend design, dataviz patterns, and reusable components.
        </p>
        
        <div className="mt-12 bg-white rounded-2xl p-12 text-center">
          <p className="font-[family-name:var(--font-roboto)] text-[#333333] italic">
            Content coming soon...
          </p>
          <Link
            href="/data-visualisation/services/audit"
            className="inline-block mt-6 bg-[#39A6A3] hover:bg-[#329d9a] text-white font-[family-name:var(--font-montserrat)] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Review sample audit →
          </Link>
        </div>
      </main>
    </div>
  );
}
