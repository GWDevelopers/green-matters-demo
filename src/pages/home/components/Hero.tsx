import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=stunning%20professional%20landscaping%20lush%20green%20manicured%20lawn%20stone%20pathway%20elegant%20residential%20property%20Nashville%20Tennessee%20golden%20hour%20warm%20sunlight%20outdoor%20living%20space%20beautiful%20trees%20flower%20beds%20pristine%20grass&width=1440&height=900&seq=hero1&orientation=landscape"
          alt="Professional landscaping Nashville TN"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D2B19]/90 via-[#0D2B19]/60 to-[#0D2B19]/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 pt-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-[#C85A3F]/20 border border-[#C85A3F]/40 text-[#f09070] text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-map-pin-2-fill text-xs" />
            </div>
            Serving Nashville &amp; Surrounding Tennessee Areas
          </div>

          <h1
            className="text-white font-bold leading-tight mb-6"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            Professional Landscaping Services in{' '}
            <span className="text-[#6EC98A]">Nashville, TN</span>
          </h1>

          <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            Full-service residential &amp; commercial landscaping. Quality work at a great price —{' '}
            <strong className="text-white">excellent customer service and reliability.</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="tel:6155930904"
              className="flex items-center justify-center gap-2 bg-[#C85A3F] hover:bg-[#b34d34] text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap text-base"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-phone-fill" />
              </div>
              Call Now: (615) 593-0904
            </a>
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 bg-white/15 hover:bg-white/25 border border-white/40 text-white font-semibold px-8 py-4 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap text-base backdrop-blur-sm"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-file-list-3-line" />
              </div>
              Get a Free Estimate
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center gap-6 mt-12 pt-12 border-t border-white/20">
            {[
              { icon: 'ri-shield-check-line', text: 'Licensed & Insured' },
              { icon: 'ri-price-tag-3-line', text: 'Free Estimates' },
              { icon: 'ri-star-line', text: 'Quality Guaranteed' },
              { icon: 'ri-time-line', text: 'Mon–Fri 7:30AM–4PM' },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-2 text-white/70 text-sm">
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className={`${badge.icon} text-[#6EC98A]`} />
                </div>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 80L1440 80L1440 40C1200 0 960 80 720 40C480 0 240 80 0 40L0 80Z" fill="#F7F4EE" />
        </svg>
      </div>
    </section>
  );
}
