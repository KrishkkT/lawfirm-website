import { useState, useEffect } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { FaStar } from 'react-icons/fa';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

export default function GoogleReviews({ isDark }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch('/api/reviews');
        const data = await response.json();

        if (response.ok && data.reviews) {
          setReviews(data.reviews);
        } else {
          setError(data.error || "Could not load reviews.");
        }
      } catch (err) {
        setError("Network error. Could not fetch reviews.");
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (reviews.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews]);

  const nextReview = () => setCurrent((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);

  return (
    <section className="py-20 bg-light-bg dark:bg-dark-bg border-t border-light-gold/10 dark:border-dark-gold/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-light-gold dark:text-dark-gold">
              CLIENT REVIEWS
            </h2>
          </div>
          <h3 className="text-3xl md:text-5xl font-serif text-primary flex items-center justify-center gap-4">
            Trusted on <FcGoogle className="w-10 h-10 md:w-12 md:h-12" />
          </h3>
          <div className="flex items-center justify-center gap-1 mt-4">
            <span className="text-primary font-bold text-xl mr-2">5.0</span>
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-[#FBBC05] w-5 h-5" />
            ))}
            <span className="text-secondary text-sm ml-2">Based on our Google Reviews</span>
          </div>
        </div>
        
        {/* State Handling (Loading / Error) */}
        {loading && (
          <div className="min-h-[300px] flex items-center justify-center">
            <div className="text-secondary text-lg animate-pulse flex items-center gap-3">
              <div className="w-6 h-6 border-4 border-light-gold border-t-transparent rounded-full animate-spin"></div>
              Syncing live reviews from Google...
            </div>
          </div>
        )}

        {error && !loading && (
          <div className="min-h-[300px] flex items-center justify-center flex-col text-center">
            <p className="text-red-500 mb-4">{error}</p>
            <p className="text-secondary text-sm max-w-md">
              (Note: To see live reviews, you must add your Google Place ID and API Key to your Vercel Environment Variables.)
            </p>
          </div>
        )}

        {/* Review Slider */}
        {!loading && !error && reviews.length > 0 && (
          <div className="max-w-4xl mx-auto relative">
            <div className="relative h-80 md:h-64 overflow-hidden">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 w-full transition-all duration-500 ease-in-out ${
                    index === current
                      ? 'opacity-100 translate-x-0'
                      : index < current
                      ? 'opacity-0 -translate-x-full'
                      : 'opacity-0 translate-x-full'
                  }`}
                >
                  <div className="bg-light-surface dark:bg-dark-surface p-8 md:p-10 rounded-2xl border border-light-gold/20 dark:border-dark-gold/20 shadow-sm h-full flex flex-col">
                    
                    {/* Header: User Info + Google Icon */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        {/* Avatar */}
                        {review.profile_photo_url ? (
                          <img src={review.profile_photo_url} alt={review.author_name} className="w-12 h-12 rounded-full" />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">
                            {review.author_name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <h4 className="font-bold text-primary">{review.author_name}</h4>
                          <span className="text-xs text-secondary">{review.relative_time_description}</span>
                        </div>
                      </div>
                      <FcGoogle className="w-6 h-6" />
                    </div>

                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <FaStar key={i} className="text-[#FBBC05] w-4 h-4" />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-secondary leading-relaxed flex-grow overflow-y-auto pr-2 custom-scrollbar italic">
                      "{review.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between mt-8">
              <div className="flex gap-3">
                <button
                  onClick={prevReview}
                  className="p-3 rounded-full border border-light-gold/30 dark:border-dark-gold/30 text-light-gold dark:text-dark-gold hover:border-light-gold dark:hover:border-dark-gold hover:bg-light-gold/10 dark:hover:bg-dark-gold/10 transition-all"
                  aria-label="Previous review"
                >
                  <IoChevronBack className="w-5 h-5" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-3 rounded-full border border-light-gold/30 dark:border-dark-gold/30 text-light-gold dark:text-dark-gold hover:border-light-gold dark:hover:border-dark-gold hover:bg-light-gold/10 dark:hover:bg-dark-gold/10 transition-all"
                  aria-label="Next review"
                >
                  <IoChevronForward className="w-5 h-5" />
                </button>
              </div>
              
              {/* Dots */}
              <div className="flex gap-2">
                {reviews.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      index === current
                        ? 'bg-light-gold dark:bg-dark-gold w-8'
                        : 'bg-light-gold/30 dark:bg-dark-gold/30 hover:bg-light-gold/60 dark:hover:bg-dark-gold/60 w-2'
                    }`}
                    aria-label={`Go to review ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Write a review button */}
        <div className="mt-12 text-center">
          <a 
            href="https://g.page/r/your-google-business-link/review" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-medium transition-colors shadow-lg hover:shadow-xl"
          >
            <FcGoogle className="w-5 h-5 bg-white rounded-full p-[2px]" />
            Write a Review
          </a>
        </div>
      </div>
    </section>
  );
}
