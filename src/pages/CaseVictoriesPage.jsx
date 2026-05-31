import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStaggerChildren } from '../hooks/useScrollReveal';
import { CASE_RESULTS } from '../utils/constants';
import { IoSearch, IoCalendar, IoLocation, IoPerson, IoRibbon, IoArrowForward } from 'react-icons/io5';
import SEO from '../components/SEO';

export default function CaseVictoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useStaggerChildren();

  // Dynamically extract unique categories for filtering
  const categories = ['All', ...new Set(CASE_RESULTS.map(result => result.type))];

  // Filter based on search query AND category pill selection
  const filteredResults = CASE_RESULTS.filter(result => {
    const matchesCategory = selectedCategory === 'All' || result.type === selectedCategory;
    const matchesSearch = 
      result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      result.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (result.court && result.court.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (result.keyHighlight && result.keyHighlight.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO
        title="Proven Case Victories & Legal Success | Thakker & Associates"
        description="Explore our proven track record of successful legal outcomes across Gujarat. View key settlements, acquittals, and judgements in business, family, property, and personal injury law."
      />

      {/* Hero Header */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img src="/classic-law-library.png" alt="Law Library" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65 dark:bg-black/80"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/45 to-transparent"></div>
        </div>

        {/* Diagonal accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-light-gold/5 dark:bg-dark-gold/5 skew-x-12 translate-x-1/3"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="text-light-gold dark:text-dark-gold font-bold tracking-[0.2em] text-xs uppercase mb-4 pl-4 border-l-2 border-light-gold dark:border-dark-gold">
                Proven Track Record
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-serif mb-6 leading-tight">
                Our Legal <br />
                <span className="text-light-gold italic">Victories.</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed max-w-xl">
                Every victory represents our commitment to justice, relentless advocacy, and strategic excellence. Browse our landmark judgments, settlements, and acquittals across Gujarat.
              </p>
            </div>

            <div className="lg:col-span-5 w-full">
              <div className="p-6 md:p-8 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-light-gold/10 rounded-full blur-3xl group-hover:bg-light-gold/25 transition-colors"></div>
                <div className="relative z-10">
                  <h3 className="text-xl text-white font-serif mb-4 flex items-center gap-2">
                    <IoSearch className="text-light-gold" /> Search Cases
                  </h3>
                  <input
                    type="text"
                    placeholder="Search by keywords, court, result..."
                    className="w-full bg-black/45 border border-white/20 rounded-xl px-4 py-3.5 text-white outline-none focus:border-light-gold focus:bg-black/65 transition-all"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="mt-4 flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold mr-1">Quick Tags:</span>
                    {['Settlement', 'Acquittal', 'High Court', 'Dispute'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => setSearchQuery(tag)}
                        className="px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/60 text-[9px] uppercase font-bold hover:bg-light-gold/15 hover:text-light-gold transition-all"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter and Grid Content */}
      <section className="py-12 md:py-20 bg-light-bg dark:bg-dark-bg min-h-[500px]">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Category Filters */}
          <div className="flex flex-wrap gap-2.5 justify-center mb-12 border-b border-light-gold/10 dark:border-dark-gold/10 pb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase border transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-light-gold dark:bg-dark-gold text-white border-light-gold dark:border-dark-gold shadow-md'
                    : 'bg-light-surface dark:bg-dark-surface text-secondary border-light-gold/20 dark:border-dark-gold/20 hover:border-light-gold/50 dark:hover:border-dark-gold/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid of Results */}
          {filteredResults.length > 0 ? (
            <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredResults.map((result) => (
                <div
                  key={result.id}
                  className="bg-light-surface dark:bg-dark-surface p-6 rounded-2xl border border-light-gold/15 dark:border-dark-gold/15 hover:border-light-gold dark:hover:border-dark-gold hover:shadow-xl dark:hover:shadow-2xl/20 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
                  data-stagger
                >
                  {/* Subtle top indicator */}
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-light-gold/40 to-light-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>

                  <div>
                    {/* Category Header Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] font-bold tracking-widest text-light-gold dark:text-dark-gold uppercase bg-light-gold/10 dark:bg-dark-gold/10 px-3 py-1.5 rounded-md">
                        {result.type}
                      </span>
                      {result.year && (
                        <span className="flex items-center gap-1 text-[11px] text-secondary font-medium">
                          <IoCalendar className="text-light-gold/60 w-3.5 h-3.5" />
                          {result.year}
                        </span>
                      )}
                    </div>

                    {/* Victory Title */}
                    <h3 className="font-serif text-xl md:text-2xl text-primary mb-3 leading-snug group-hover:text-light-gold dark:group-hover:text-dark-gold transition-colors">
                      {result.title}
                    </h3>

                    {/* Metadata Badges */}
                    <div className="flex flex-col gap-2.5 my-4 p-3.5 bg-light-bg/50 dark:bg-dark-bg/40 rounded-xl text-xs text-secondary border border-light-gold/5">
                      {result.court && (
                        <div className="flex items-center gap-2">
                          <IoLocation className="text-light-gold/60 w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate"><strong>Court:</strong> {result.court}</span>
                        </div>
                      )}
                      {result.clientType && (
                        <div className="flex items-center gap-2">
                          <IoPerson className="text-light-gold/60 w-3.5 h-3.5 flex-shrink-0" />
                          <span className="truncate"><strong>Client:</strong> {result.clientType}</span>
                        </div>
                      )}
                    </div>

                    {/* Description */}
                    <p className="text-secondary text-sm leading-relaxed mb-6">
                      {result.description}
                    </p>
                  </div>

                  {/* Highlights/Callout */}
                  {result.keyHighlight && (
                    <div className="mt-auto pt-4 border-t border-light-gold/10 dark:border-dark-gold/10 flex items-center gap-2 text-xs font-semibold text-primary">
                      <IoRibbon className="text-light-gold w-4 h-4 flex-shrink-0" />
                      <span>{result.keyHighlight}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-light-surface dark:bg-dark-surface rounded-2xl border border-light-gold/10 dark:border-dark-gold/10">
              <p className="text-secondary text-xl mb-4">No case victories match your current search.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="text-light-gold font-bold uppercase tracking-widest hover:underline text-sm"
              >
                Reset Filters & Search
              </button>
            </div>
          )}

          {/* Bottom Call to Action */}
          <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-light-gold/5 to-light-gold/15 dark:from-dark-gold/5 dark:to-dark-gold/15 border border-light-gold/20 dark:border-dark-gold/20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left max-w-xl">
              <h3 className="font-serif text-2xl md:text-3xl text-primary mb-3">Facing a Similar Legal Issue?</h3>
              <p className="text-secondary leading-relaxed text-sm md:text-base">
                Let us put our proven strategy and expertise to work for you. Schedule a confidential consultation with Advocate Jaymin Thakker.
              </p>
            </div>
            <Link to="/contact" className="btn-gold flex items-center gap-2 whitespace-nowrap group">
              Consult With Us <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}
