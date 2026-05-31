import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStaggerChildren } from '../hooks/useScrollReveal';
import { FAQS } from '../utils/constants';
import { IoChevronDown, IoArrowForward } from 'react-icons/io5';
import SEO from '../components/SEO';

export default function FAQPage() {
  const [expandedId, setExpandedId] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useStaggerChildren();

  const filteredFaqs = FAQS.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <SEO
        title="Common Legal Questions & Expert Guidance | Bhavnagar Law Firm"
        description="Get answers to frequent legal doubts regarding personal injury, property disputes, family law, and more in Bhavnagar, Gujarat. Honest guidance from Thakker & Associates."
      />
      <script type="application/ld+json">
        {JSON.stringify(faqSchema)}
      </script>
      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <img src="/classic-law-library.png" alt="FAQ Hub" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/60 dark:bg-black/75"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        </div>

        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-light-gold/5 dark:bg-dark-gold/5 skew-x-12 translate-x-1/2"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-8 leading-[1.05]">
                Legal <br />
                <span className="text-light-gold italic">Clarified.</span>
              </h1>

              <p className="text-white/80 text-xl leading-relaxed mb-10 max-w-xl">
                Get immediate answers to Gujarat's most common legal questions. Expert insights from 20+ years of active litigation.
              </p>
            </div>

            <div className="block lg:mt-0 mt-8">
              <div className="relative p-6 md:p-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden group">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-light-gold/20 rounded-full blur-3xl group-hover:bg-light-gold/30 transition-colors"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl text-white font-serif mb-4">Quick Search</h3>
                  <div className="relative mb-6">
                    <input
                      type="text"
                      placeholder="e.g. Divorce, Property, Bail..."
                      className="w-full bg-black/40 border border-white/20 rounded-xl px-5 py-4 text-white outline-none focus:border-light-gold focus:bg-black/60 transition-all text-lg"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <div className="space-y-3">
                    <p className="text-xs uppercase tracking-widest text-light-gold/60 font-bold">Trending Topics</p>
                    <div className="flex flex-wrap gap-2">
                      {['Section 138', 'Mutual Divorce', 'FIR Quashing', 'Title Clear'].map(tag => (
                        <button
                          key={tag}
                          onClick={() => setSearchQuery(tag)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/70 text-[10px] uppercase font-bold hover:bg-light-gold/10 hover:text-light-gold transition-all"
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
        </div>
      </section>

      <div id="faq-list"></div>

      {/* FAQ Content */}
      <section className="py-12 md:py-20 bg-light-bg dark:bg-dark-bg min-h-[400px]">
        <div className="max-w-4xl mx-auto px-6">
          {filteredFaqs.length > 0 ? (
            <div ref={ref} className="space-y-4">
              {filteredFaqs.map((faq) => (
                <div
                  key={faq.id}
                  className="group border border-light-gold/20 dark:border-dark-gold/20 rounded-xl overflow-hidden hover:border-light-gold/50 dark:hover:border-dark-gold/50 transition-all duration-300"
                  data-stagger
                >
                <button
                  onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between hover:bg-light-gold/5 dark:hover:bg-dark-gold/5 transition-colors duration-200"
                >
                  <h4 className=" text-lg md:text-xl text-primary text-left font-medium group-hover:text-light-gold dark:group-hover:text-dark-gold transition-colors pr-4">
                    {faq.question}
                  </h4>
                  <IoChevronDown
                    className={`w-5 h-5 text-light-gold dark:text-dark-gold flex-shrink-0 transition-transform duration-300 ${expandedId === faq.id ? 'rotate-180' : ''
                      }`}
                  />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${expandedId === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                  <div className="px-6 pb-5 border-t border-light-gold/10 dark:border-dark-gold/10 bg-light-surface/50 dark:bg-dark-surface/50 pt-4">
                    <p className="text-secondary leading-relaxed text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-secondary text-xl mb-6">No matches found for "{searchQuery}"</p>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-light-gold font-bold uppercase tracking-widest hover:underline"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* CTA */}
          <div className="mt-16 p-8 rounded-2xl bg-light-gold/10 dark:bg-dark-gold/10 border border-light-gold/20 dark:border-dark-gold/20 text-center">
            <h3 className=" text-2xl text-primary mb-3">Still Have Questions?</h3>
            <p className="text-secondary mb-6">
              Didn't find the answer you're looking for? Contact us directly.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 btn-gold group">
              Contact Us <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
