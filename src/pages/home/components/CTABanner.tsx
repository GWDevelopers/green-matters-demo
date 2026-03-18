import { Link } from 'react-router-dom';

export default function CTABanner() {
  return (
    <section className="py-20 bg-[#F7F4EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Main CTA */}
        <div className="relative overflow-hidden rounded-3xl bg-[#1E4D2B] min-h-[440px] flex">
          {/* Left image */}
          <div className="hidden lg:block lg:w-5/12 relative">
            <img
              src="https://readdy.ai/api/search-image?query=luxury%20outdoor%20patio%20natural%20stone%20pavers%20outdoor%20fireplace%20wood%20burning%20elegant%20seating%20area%20Nashville%20Tennessee%20backyard%20evening%20warm%20glowing%20lights%20lush%20greenery%20surrounding&width=700&height=500&seq=cta1&orientation=landscape"
              alt="Hardscaping Nashville TN outdoor patio"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#1E4D2B]/80" />
            <div className="absolute top-6 left-6 bg-white/90 text-[#1E4D2B] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
              Hardscaping Specialists
            </div>
          </div>

          {/* Right content */}
          <div className="flex-1 flex items-center justify-center p-10 lg:p-14">
            <div className="max-w-lg text-center">
              <h2
                className="text-white font-bold text-3xl lg:text-4xl leading-tight mb-5"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Ready to Transform Your Outdoor Space?
              </h2>
              <p className="text-white/70 text-base leading-relaxed mb-8">
                From lush lawn care to beautiful hardscaping and patios — Green Matters Landscaping delivers the outdoor space you&apos;ve always wanted. Contact us today for your free consultation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/contact"
                  className="flex items-center justify-center gap-2 bg-[#C85A3F] hover:bg-[#b34d34] text-white font-semibold px-7 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  Schedule Free Estimate
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-arrow-right-line" />
                  </div>
                </Link>
                <a
                  href="tel:6155930904"
                  className="flex items-center justify-center gap-2 border border-white/40 text-white hover:bg-white/10 font-semibold px-7 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="w-5 h-5 flex items-center justify-center">
                    <i className="ri-phone-line" />
                  </div>
                  (615) 593-0904
                </a>
              </div>
              <p className="text-white/40 text-xs mt-5">Available Mon – Fri, 7:30 AM – 4 PM</p>
            </div>
          </div>
        </div>

        {/* Service Areas Strip */}
        <div className="mt-10 bg-white rounded-2xl p-6">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="flex items-center gap-2 text-[#1E4D2B] font-semibold text-sm whitespace-nowrap">
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-map-pin-2-fill text-[#C85A3F]" />
              </div>
              Service Areas:
            </div>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
              {[
                'Nashville', 'Mount Juliet', 'Smyrna', 'Lebanon',
                'Antioch', 'Brentwood', 'Franklin',
              ].map((area) => (
                <span
                  key={area}
                  className="text-xs text-gray-600 bg-[#F7F4EE] px-3 py-1.5 rounded-full"
                >
                  {area}, TN
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
