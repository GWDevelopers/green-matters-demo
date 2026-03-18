const stats = [
  { value: '500+', label: 'Projects Completed', icon: 'ri-tools-line' },
  { value: '8+', label: 'Cities Served', icon: 'ri-map-pin-2-line' },
  { value: '100%', label: 'Free Estimates', icon: 'ri-gift-line' },
  { value: '5★', label: 'Customer Satisfaction', icon: 'ri-star-fill' },
];

export default function TrustIndicators() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left text */}
          <div className="lg:w-1/2">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4A7C59] mb-3 block">
              Why Nashville Trusts Green Matters
            </span>
            <h2
              className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] leading-tight mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Trusted by Nashville Homeowners &amp;{' '}
              <em className="font-normal text-[#1E4D2B]">Businesses Across Middle Tennessee</em>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Green Matters Landscaping is a full-service residential and commercial landscaping company. We offer quality work at a great price and pride ourselves on <strong className="text-gray-700">excellent customer service</strong> and reliability. Our experienced crew handles everything from basic lawn care Nashville to complex hardscaping — with the same dedication to excellence every time.
            </p>
            <div className="flex flex-wrap gap-3">
              {[
                'Residential & Commercial',
                'Quality Work',
                'Licensed & Insured',
                'Free Estimates',
              ].map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#1E4D2B] bg-[#1E4D2B]/10 px-3 py-1.5 rounded-full"
                >
                  <div className="w-3 h-3 flex items-center justify-center">
                    <i className="ri-checkbox-circle-fill text-xs text-[#4A7C59]" />
                  </div>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right stats grid */}
          <div className="lg:w-1/2 grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-[#F7F4EE] rounded-2xl p-6 flex flex-col items-center text-center"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[#1E4D2B]/10 rounded-full mb-4">
                  <i className={`${stat.icon} text-[#1E4D2B] text-xl`} />
                </div>
                <span
                  className="text-4xl font-bold text-[#1E4D2B] mb-1"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {stat.value}
                </span>
                <span className="text-gray-500 text-xs font-medium">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
