import { useParams, Link } from 'react-router-dom';
import { IoArrowForward, IoCheckmarkCircle, IoLocationSharp, IoCall } from 'react-icons/io5';
import { PRACTICE_AREAS, FIRM_DATA } from '../utils/constants';
import SEO from '../components/SEO';
import { useStaggerChildren } from '../hooks/useScrollReveal';

export default function CityLandingPage() {
  const { city } = useParams();
  const ref = useStaggerChildren();

  const cityName = city.charAt(0).toUpperCase() + city.slice(1);

  const content = {
    bhavnagar: "Our primary office in Bhavnagar serves as the central hub for our legal expertise across Saurashtra.",
    ahmedabad: "Our Ahmedabad practice exclusively focuses on SSRD (Special Secretary Revenue Department) cases, providing expert representation at the state capital.",
    botad: "Supporting Botad's growing legal needs with strategic counsel and proven litigation expertise.",
    mahuva: "Extending our commitment to justice to the Mahuva community with personalized legal support.",
    talaja: "Expert legal advice and dedicated representation for the township of Talaja and surrounding areas."
  };

  const cityDescription = content[city.toLowerCase()] || `Premium legal services and expert representation for ${cityName} residents.`;

  const isAhmedabad = city.toLowerCase() === 'ahmedabad';

  return (
    <>
      <SEO
        title={`Top Law Firm in ${cityName} | Advocate Jaymin Thakker`}
        description={`Seeking expert legal services in ${cityName}? Thakker & Associates provides strategic counsel in Personal Injury, Family Law, and Corporate Litigation.`}
      />

      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img src="/courtroom-professionals.png" alt={`Legal Services in ${cityName}`} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/65"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-12">
            <div className="max-w-4xl">
              <h1 className="text-5xl md:text-7xl lg:text-7xl text-white font-serif mb-8 leading-[1.1]">
                {cityName}'s Choice for <br />
                <span className="text-light-gold italic">Expert Advocacy</span>
              </h1>
              <p className="text-white/80 text-xl leading-relaxed mb-10 max-w-2xl">
                {cityDescription}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact">
                  <button className="btn-gold flex items-center gap-2 group text-base px-10">
                    Get Legal Advice <IoArrowForward className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                <a href={`tel:${FIRM_DATA.phone.replace(/\s+/g, '')}`}>
                  <button className="px-8 py-3.5 rounded-full border-2 border-white/40 text-white font-semibold transition-all hover:bg-white/10 flex items-center gap-2">
                    <IoCall /> Call Now
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Services Grid */}
      <section className="py-12 md:py-20 bg-light-bg dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-label justify-center mb-4 pl-0 border-l-0">LEGAL SERVICES IN {cityName.toUpperCase()}</h2>
            <h3 className="text-4xl md:text-5xl text-primary mb-6 font-serif">Comprehensive Representation</h3>
          </div>

          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {isAhmedabad ? (
              <div className="lg:col-span-3 p-10 rounded-3xl bg-white dark:bg-dark-surface border-2 border-light-gold shadow-xl group" data-stagger>
                <h4 className="text-3xl text-primary font-serif mb-6 group-hover:text-light-gold transition-colors">SSRD (Special Secretary Revenue Department) Cases</h4>
                <p className="text-secondary text-lg leading-relaxed mb-8">
                  We specialize exclusively in handling complex SSRD matters in Ahmedabad. Our expertise covers appeals, revisions, and representational services before the Special Secretary of the Revenue Department.
                </p>
                <Link
                  to="/practice-areas/revenue-law"
                  className="inline-flex items-center gap-3 text-light-gold font-bold text-sm uppercase tracking-[0.2em]"
                >
                  View Specialized SSRD Services <IoArrowForward className="w-5 h-5" />
                </Link>
              </div>
            ) : (
              PRACTICE_AREAS.slice(0, 6).map((area) => (
                <div key={area.id} className="p-8 rounded-2xl bg-white dark:bg-dark-surface border border-light-gold/10 hover:border-light-gold transition-all group" data-stagger>
                  <h4 className="text-2xl text-primary font-medium mb-4 group-hover:text-light-gold transition-colors">{area.name}</h4>
                  <p className="text-secondary text-sm leading-relaxed mb-6">{area.description}</p>
                  <Link
                    to={`/practice-areas/${area.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className="inline-flex items-center gap-2 text-light-gold font-bold text-xs uppercase tracking-widest"
                  >
                    Learn More <IoArrowForward />
                  </Link>
                </div>
              ))
            )}
          </div>

        </div>
      </section>

      {/* Local Contact Section */}
      <section className="py-12 md:py-20 bg-light-surface dark:bg-dark-surface overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl text-primary font-serif mb-8">Need Legal Assistance in {cityName}?</h2>
              <p className="text-secondary text-lg leading-relaxed mb-10">
                {isAhmedabad
                  ? "Looking for expert representation for your SSRD case in Ahmedabad? Thakker & Associates provides the specialized knowledge and strategic approach required for successful revenue appeals."
                  : `Whether it's a personal injury claim, a family dispute, or a complex corporate transaction, Thakker & Associates is here to provide the strategic counsel you need in ${cityName}.`}
              </p>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-light-gold/10 flex items-center justify-center text-light-gold">
                    <IoCall className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-secondary uppercase tracking-widest font-bold">Call or Whatsapp</p>
                    <p className="text-lg text-primary font-medium">{FIRM_DATA.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img src="/legal-consultation.png" alt="Legal Consultation" className="w-full h-96 object-cover rounded-3xl shadow-2xl" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-light-gold rounded-full flex items-center justify-center text-center p-4 shadow-xl rotate-12">
                <p className="text-white text-sm font-bold">Book {cityName} Visit</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
