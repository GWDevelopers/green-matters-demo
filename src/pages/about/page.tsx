import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

const values = [
  {
    icon: 'ri-trophy-line',
    title: 'Quality Work',
    desc: 'We take pride in every project, large or small. Our team holds themselves to the highest standards to ensure your landscaping exceeds expectations.',
  },
  {
    icon: 'ri-map-pin-2-line',
    title: 'Local Expertise',
    desc: 'Based right here in Nashville, TN, we understand the local climate, soil conditions, and plant varieties that thrive in our community.',
  },
  {
    icon: 'ri-price-tag-3-line',
    title: 'Great Pricing',
    desc: 'We offer quality landscaping services at a great price — no hidden fees, no surprises. Just honest, competitive rates for outstanding work.',
  },
  {
    icon: 'ri-heart-line',
    title: 'Customer Satisfaction',
    desc: 'Our clients\' satisfaction is our top priority. We listen carefully, communicate clearly, and go the extra mile to ensure you\'re thrilled with results.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Licensed & Insured',
    desc: 'Fully licensed and insured for your peace of mind. You can trust Green Matters Landscaping to handle your property with professionalism and care.',
  },
  {
    icon: 'ri-customer-service-2-line',
    title: 'Excellent Service',
    desc: 'We pride ourselves on reliability and responsive communication — from your first call to the final walkthrough of your completed project.',
  },
];

const milestones = [
  { year: '2015', text: 'Green Matters Landscaping founded in Nashville, TN' },
  { year: '2017', text: 'Expanded services to include hardscaping and land clearing' },
  { year: '2019', text: 'Grew service area to include Brentwood, Franklin & Mount Juliet' },
  { year: '2021', text: 'Completed 300+ residential and commercial projects' },
  { year: '2024', text: 'Expanded hardscaping division with outdoor fireplaces & patios' },
  { year: '2026', text: 'Serving 8+ cities across Middle Tennessee' },
];

export default function About() {
  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* Hero */}
      <section className="relative bg-[#1E4D2B] pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img
            src="https://readdy.ai/api/search-image?query=professional%20landscaping%20team%20working%20lush%20green%20residential%20property%20Nashville%20Tennessee%20quality%20workmanship%20outdoor%20professional%20company%20crew&width=1440&height=400&seq=abouthero&orientation=landscape"
            alt=""
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <nav className="text-green-300/70 text-sm mb-5">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
            <span className="mx-2">&rsaquo;</span>
            <span className="text-white">About Us</span>
          </nav>
          <h1
            className="text-white text-5xl lg:text-6xl font-bold mb-5"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            About Green Matters Landscaping
          </h1>
          <p className="text-green-200/80 text-lg max-w-2xl mx-auto">
            Nashville&apos;s trusted landscaping partner — built on quality work, great pricing, and genuine customer care.
          </p>
        </div>
      </section>

      <main className="bg-[#F7F4EE]">
        {/* Story Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              {/* Image */}
              <div className="lg:w-5/12">
                <div className="relative rounded-3xl overflow-hidden h-96 lg:h-[520px]">
                  <img
                    src="https://readdy.ai/api/search-image?query=professional%20landscaping%20team%20crew%20working%20beautiful%20residential%20property%20Nashville%20Tennessee%20green%20lawn%20quality%20workmanship%20sunny%20day%20outdoor%20professional%20landscapers%20uniform&width=700&height=600&seq=about1&orientation=portrait"
                    alt="Green Matters Landscaping Nashville team"
                    title="Green Matters Landscaping team serving Nashville TN"
                    className="w-full h-full object-cover object-top"
                  />
                  {/* Overlay badge */}
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 flex items-center justify-center bg-[#1E4D2B] rounded-full flex-shrink-0">
                        <i className="ri-award-line text-2xl text-white" />
                      </div>
                      <div>
                        <span className="font-bold text-[#1E4D2B] text-lg block" style={{ fontFamily: 'Playfair Display, serif' }}>
                          Quality Guaranteed
                        </span>
                        <span className="text-gray-500 text-xs">Excellence in every landscaping project</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-7/12">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#4A7C59] mb-4 block">
                  Our Story
                </span>
                <h2
                  className="text-3xl lg:text-4xl font-bold text-[#1A1A1A] mb-6 leading-tight"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Quality Work at a{' '}
                  <em className="font-normal text-[#1E4D2B]">Great Price</em>
                </h2>
                <div className="space-y-4 text-gray-500 text-sm leading-relaxed">
                  <p>
                    Green Matters Landscaping is a full-service residential and commercial landscaping company serving the Nashville area. We offer quality work at a great price and pride ourselves on excellent customer service and reliability.
                  </p>
                  <p>
                    Over the years, we&apos;ve built our reputation by expanding our services from basic <strong className="text-gray-700">lawn care Nashville</strong> to a full suite of landscaping and hardscaping solutions. Today, we offer everything from lawn aeration and sod installation to custom stone patios, outdoor fireplaces, and land clearing.
                  </p>
                  <p>
                    We serve residential and commercial clients across Nashville, Mount Juliet, Smyrna, Lebanon, Antioch, Brentwood, Franklin, and surrounding Tennessee areas. No job is too big or too small — and every single project gets our full attention and expertise.
                  </p>
                  <p>
                    When you choose Green Matters Landscaping, you&apos;re partnering with a local, experienced team that genuinely cares about your property and your satisfaction. Our goal is simple: deliver outstanding <strong className="text-gray-700">Landscaping Services Nashville</strong> at a price that works for you.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mt-8">
                  <Link
                    to="/contact"
                    className="flex items-center justify-center gap-2 bg-[#C85A3F] hover:bg-[#b34d34] text-white font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Get a Free Estimate
                  </Link>
                  <a
                    href="tel:6155930904"
                    className="flex items-center justify-center gap-2 border border-[#1E4D2B]/30 text-[#1E4D2B] hover:bg-[#1E4D2B]/5 font-semibold px-7 py-3.5 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-phone-line" />
                    </div>
                    (615) 593-0904
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Grid */}
        <section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A7C59] mb-3 block">
                Our Commitment
              </span>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#1A1A1A]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                Why Choose Green Matters Landscaping?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((v) => (
                <div key={v.title} className="bg-[#F7F4EE] rounded-2xl p-7">
                  <div className="w-12 h-12 flex items-center justify-center bg-[#1E4D2B]/10 rounded-xl mb-5">
                    <i className={`${v.icon} text-[#1E4D2B] text-xl`} />
                  </div>
                  <h3 className="font-bold text-[#1A1A1A] mb-3">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6 lg:px-10">
            <div className="text-center mb-14">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#4A7C59] mb-3 block">
                Our Journey
              </span>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#1A1A1A]"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                A Decade of Growth
              </h2>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-[#1E4D2B]/20 -translate-x-1/2 hidden lg:block" />
              <div className="flex flex-col gap-8">
                {milestones.map((m, i) => (
                  <div
                    key={m.year}
                    className={`flex items-center gap-8 ${
                      i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    }`}
                  >
                    <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                      <div className={`bg-white rounded-2xl p-6 inline-block w-full lg:w-auto lg:max-w-sm ${i % 2 === 0 ? 'lg:ml-auto' : ''}`}>
                        <span
                          className="text-2xl font-bold text-[#1E4D2B] block mb-2"
                          style={{ fontFamily: 'Playfair Display, serif' }}
                        >
                          {m.year}
                        </span>
                        <p className="text-gray-500 text-sm">{m.text}</p>
                      </div>
                    </div>
                    <div className="hidden lg:flex w-10 h-10 items-center justify-center bg-[#1E4D2B] rounded-full flex-shrink-0 z-10">
                      <div className="w-3 h-3 bg-white rounded-full" />
                    </div>
                    <div className="flex-1 hidden lg:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#1E4D2B] py-20 text-center">
          <div className="max-w-2xl mx-auto px-6">
            <h2
              className="text-white text-3xl font-bold mb-4"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Ready to Experience the Green Matters Difference?
            </h2>
            <p className="text-green-200/80 mb-8">
              Join hundreds of satisfied Nashville homeowners and businesses who trust Green Matters Landscaping for quality work at a great price.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-[#C85A3F] hover:bg-[#b34d34] text-white font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                Get a Free Estimate
              </Link>
              <a
                href="tel:6155930904"
                className="border border-white/30 text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
              >
                (615) 593-0904
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
