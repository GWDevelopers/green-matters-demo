import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

const services = [
  {
    icon: 'ri-scissors-cut-line',
    title: 'Lawn Care',
    subtitle: 'Mowing, Edging & Trimming',
    desc: 'Regular professional lawn care is the foundation of a beautiful yard. Our skilled crew provides precise mowing, clean edging, and detail trimming to keep your Nashville lawn looking its best week after week. We customize our schedule to your lawn\'s growth patterns and seasonal needs.',
    features: ['Weekly & bi-weekly plans', 'Edging & trimming included', 'Clipping cleanup', 'Year-round availability'],
    img: 'https://readdy.ai/api/search-image?query=professional%20lawn%20mowing%20lush%20green%20stripes%20manicured%20grass%20residential%20yard%20Nashville%20Tennessee%20sunny%20summer%20day%20neat%20clean%20bright%20professional%20landscaper%20riding%20mower&width=700&height=480&seq=svcp1&orientation=landscape',
    accent: '#1E4D2B',
  },
  {
    icon: 'ri-wind-line',
    title: 'Lawn Aeration & Overseeding',
    subtitle: 'Revitalize Your Lawn',
    desc: 'Compacted soil prevents water, nutrients, and air from reaching grass roots. Our deep aeration service breaks up compaction while strategic overseeding fills in thin patches with premium grass seed. The result is a thicker, greener, more resilient lawn that thrives through Nashville\'s seasons.',
    features: ['Core aeration service', 'Premium grass seed blends', 'Fertilization options', 'Fall & spring scheduling'],
    img: 'https://readdy.ai/api/search-image?query=lawn%20aeration%20core%20plugs%20overseeding%20healthy%20thick%20green%20grass%20residential%20property%20Nashville%20Tennessee%20fall%20lawn%20care%20treatment%20professional%20service%20lush&width=700&height=480&seq=svcp2&orientation=landscape',
    accent: '#4A7C59',
  },
  {
    icon: 'ri-landscape-line',
    title: 'Grading & Land Preparation',
    subtitle: 'Solid Foundations',
    desc: 'Proper grading ensures water drains away from your home and prevents puddles and erosion. Whether you\'re prepping for new sod, a garden, or construction, our team delivers precise land grading and soil preparation to set the foundation for outstanding landscaping results.',
    features: ['Drainage solutions', 'Slope correction', 'Soil preparation', 'Pre-construction grading'],
    img: 'https://readdy.ai/api/search-image?query=land%20grading%20preparation%20landscaping%20earthwork%20residential%20property%20Nashville%20Tennessee%20leveling%20smooth%20soil%20lawn%20yard%20professional%20equipment%20service%20clean%20site&width=700&height=480&seq=svcp3&orientation=landscape',
    accent: '#8B6914',
  },
  {
    icon: 'ri-layout-grid-line',
    title: 'Sod Installation',
    subtitle: 'Instant Green Results',
    desc: 'Get an instantly beautiful, lush lawn with professional sod installation. We handle every step — from soil preparation and grading to sod selection, installation, and post-install care instructions. Transform your bare or worn-out lawn into a stunning green carpet in just one day.',
    features: ['Premium sod varieties', 'Complete site prep', 'Same-day transformation', 'Post-install guidance'],
    img: 'https://readdy.ai/api/search-image?query=sod%20installation%20fresh%20green%20grass%20rolls%20laying%20residential%20lawn%20landscaping%20crew%20Nashville%20Tennessee%20sunny%20day%20clean%20yard%20new%20lawn%20transformation%20professional&width=700&height=480&seq=svcp4&orientation=landscape',
    accent: '#2D6A3F',
  },
  {
    icon: 'ri-plant-line',
    title: 'Plant Installation',
    subtitle: 'Curb Appeal & Garden Design',
    desc: 'Beautiful plants, shrubs, and trees elevate your property\'s curb appeal and create inviting outdoor spaces. Our plant installation team selects species suited to Nashville\'s climate, designs attractive garden beds, and installs everything with professional care for long-term success.',
    features: ['Climate-suited selections', 'Garden bed design', 'Mulching & edging', 'Seasonal color options'],
    img: 'https://readdy.ai/api/search-image?query=professional%20plant%20installation%20colorful%20shrubs%20flowers%20garden%20bed%20mulch%20residential%20property%20Nashville%20Tennessee%20neat%20organized%20beautiful%20landscape%20design%20curb%20appeal&width=700&height=480&seq=svcp5&orientation=landscape',
    accent: '#5A7A2A',
  },
  {
    icon: 'ri-tree-line',
    title: 'Land Clearing',
    subtitle: 'Site Preparation',
    desc: 'Whether clearing overgrown vegetation, removing trees, or preparing a site for development, Green Matters Landscaping provides efficient, professional land clearing services. We handle residential and commercial projects of all sizes, leaving your property clean and ready for its next transformation.',
    features: ['Tree & brush removal', 'Stump grinding', 'Debris hauling', 'Commercial & residential'],
    img: 'https://readdy.ai/api/search-image?query=land%20clearing%20service%20residential%20commercial%20property%20Nashville%20Tennessee%20overgrown%20vegetation%20removal%20clean%20site%20preparation%20professional%20crew%20equipment%20sunlight%20trees&width=700&height=480&seq=svcp6&orientation=landscape',
    accent: '#6B4226',
  },
  {
    icon: 'ri-building-2-line',
    title: 'Hardscaping',
    subtitle: 'Patios, Fireplaces & Fencing',
    desc: 'Elevate your outdoor living with stunning hardscape features that add beauty, function, and value to your property. From custom stone patios and natural pavers to outdoor fireplaces and privacy fencing, our hardscaping Nashville team creates spaces you\'ll enjoy for decades.',
    features: ['Custom stone patios', 'Outdoor fireplaces', 'Privacy fencing', 'Natural pavers & walkways'],
    img: 'https://readdy.ai/api/search-image?query=luxury%20outdoor%20stone%20patio%20natural%20pavers%20outdoor%20fireplace%20elegant%20landscaping%20seating%20area%20evening%20warm%20lights%20Nashville%20Tennessee%20backyard%20hardscaping%20high%20end%20residential&width=700&height=480&seq=svcp7&orientation=landscape',
    accent: '#C85A3F',
  },
];

export default function Services() {
  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* Page Hero */}
      <section className="relative bg-[#1E4D2B] pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://readdy.ai/api/search-image?query=lush%20green%20landscaping%20texture%20pattern%20grass%20plants%20leaves%20organic%20nature%20background%20Nashville%20Tennessee%20professional%20landscaping&width=1440&height=400&seq=svchero&orientation=landscape"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <nav className="text-green-300/70 text-sm mb-5">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
            <span className="mx-2">&rsaquo;</span>
            <span className="text-white">Services</span>
          </nav>
          <h1
            className="text-white text-5xl lg:text-6xl font-bold mb-5"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Our Services
          </h1>
          <p className="text-green-200/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Comprehensive landscaping solutions for every residential and commercial need across Nashville, TN and surrounding areas.
          </p>
        </div>
      </section>

      {/* Services List */}
      <main className="bg-[#F7F4EE] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col gap-8">
            {services.map((svc, idx) => (
              <article
                key={svc.title}
                className={`bg-white rounded-3xl overflow-hidden flex flex-col ${
                  idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Image */}
                <div className="lg:w-5/12 h-72 lg:h-auto overflow-hidden relative">
                  <img
                    src={svc.img}
                    alt={`${svc.title} Nashville TN`}
                    title={`${svc.title} - Green Matters Landscaping Nashville`}
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{ background: `linear-gradient(135deg, ${svc.accent}44, transparent)` }}
                  />
                </div>

                {/* Content */}
                <div className="lg:w-7/12 p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-12 h-12 flex items-center justify-center rounded-xl"
                      style={{ backgroundColor: `${svc.accent}18` }}
                    >
                      <i className={`${svc.icon} text-2xl`} style={{ color: svc.accent }} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-widest text-gray-400">
                        {svc.subtitle}
                      </span>
                    </div>
                  </div>

                  <h2
                    className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-4"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {svc.title}
                  </h2>

                  <p className="text-gray-500 leading-relaxed text-sm mb-6">{svc.desc}</p>

                  <ul className="grid grid-cols-2 gap-2 mb-8">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-4 h-4 flex items-center justify-center flex-shrink-0">
                          <i className="ri-checkbox-circle-fill" style={{ color: svc.accent }} />
                        </div>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link
                      to="/contact"
                      className="flex items-center justify-center gap-2 text-white font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap text-sm"
                      style={{ backgroundColor: svc.accent }}
                    >
                      Get a Free Estimate
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-arrow-right-line text-xs" />
                      </div>
                    </Link>
                    <a
                      href="tel:6155930904"
                      className="flex items-center justify-center gap-2 border text-gray-700 hover:bg-gray-50 font-semibold px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap text-sm"
                      style={{ borderColor: `${svc.accent}40` }}
                    >
                      <div className="w-4 h-4 flex items-center justify-center">
                        <i className="ri-phone-line text-xs" style={{ color: svc.accent }} />
                      </div>
                      Call Now
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 bg-[#1E4D2B] rounded-3xl p-10 text-center">
            <h3
              className="text-white text-3xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Need Multiple Services?
            </h3>
            <p className="text-green-200/80 mb-8 max-w-lg mx-auto">
              We offer custom Landscaping Services Nashville packages combining multiple services for maximum value. Contact Green Matters Landscaping for a tailored free estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-[#C85A3F] hover:bg-[#b34d34] text-white font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                Contact Us Today
              </Link>
              <a
                href="tel:6155930904"
                className="border border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
              >
                <div className="w-5 h-5 flex items-center justify-center">
                  <i className="ri-phone-line" />
                </div>
                (615) 593-0904
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
