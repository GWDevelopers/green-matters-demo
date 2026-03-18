import { Link } from 'react-router-dom';

const services = [
  {
    icon: 'ri-scissors-cut-line',
    title: 'Lawn Care',
    desc: 'Regular mowing, edging, and trimming to keep your lawn looking pristine all season long.',
    img: 'https://readdy.ai/api/search-image?query=professional%20lawn%20mowing%20service%20lush%20green%20stripes%20manicured%20grass%20residential%20yard%20Nashville%20Tennessee%20sunny%20summer%20day%20neat%20clean%20bright%20crisp&width=600&height=400&seq=svc1&orientation=landscape',
  },
  {
    icon: 'ri-wind-line',
    title: 'Lawn Aeration & Overseeding',
    desc: 'Revitalize your lawn with deep aeration and overseeding for thicker, healthier grass.',
    img: 'https://readdy.ai/api/search-image?query=lawn%20aeration%20overseeding%20service%20healthy%20grass%20lawn%20care%20professional%20residential%20property%20Nashville%20green%20thick%20lawn%20treatment%20soil%20sunlight&width=600&height=400&seq=svc2&orientation=landscape',
  },
  {
    icon: 'ri-landscape-line',
    title: 'Grading & Land Prep',
    desc: 'Expert grading and land preparation ensures proper drainage and a solid foundation.',
    img: 'https://readdy.ai/api/search-image?query=land%20grading%20preparation%20landscaping%20earthwork%20residential%20property%20Nashville%20Tennessee%20leveling%20soil%20lawn%20yard%20professional%20service&width=600&height=400&seq=svc3&orientation=landscape',
  },
  {
    icon: 'ri-layout-grid-line',
    title: 'Sod Installation',
    desc: 'Instant curb appeal with professional sod installation — from prep to a lush, green finish.',
    img: 'https://readdy.ai/api/search-image?query=sod%20installation%20fresh%20green%20grass%20rolls%20residential%20lawn%20landscaping%20crew%20Nashville%20Tennessee%20sunny%20day%20clean%20yard%20new%20lawn%20transformation&width=600&height=400&seq=svc4&orientation=landscape',
  },
  {
    icon: 'ri-plant-line',
    title: 'Plant Installation',
    desc: 'Beautiful garden beds, shrubs, and trees installed by experienced landscaping professionals.',
    img: 'https://readdy.ai/api/search-image?query=professional%20plant%20installation%20colorful%20shrubs%20flowers%20garden%20bed%20mulch%20residential%20property%20Nashville%20Tennessee%20neat%20organized%20beautiful%20landscape%20design&width=600&height=400&seq=svc5&orientation=landscape',
  },
  {
    icon: 'ri-tree-line',
    title: 'Land Clearing',
    desc: 'Efficient land clearing for residential and commercial sites, ready for new landscaping.',
    img: 'https://readdy.ai/api/search-image?query=land%20clearing%20service%20residential%20commercial%20property%20Nashville%20Tennessee%20tree%20removal%20brush%20clearing%20professional%20crew%20clean%20site%20preparation&width=600&height=400&seq=svc6&orientation=landscape',
  },
  {
    icon: 'ri-building-2-line',
    title: 'Hardscaping',
    desc: 'Stunning patios, outdoor fireplaces, and fencing that transform your outdoor living space.',
    img: 'https://readdy.ai/api/search-image?query=beautiful%20outdoor%20stone%20patio%20natural%20pavers%20outdoor%20fireplace%20elegant%20landscape%20design%20evening%20lighting%20backyard%20Nashville%20Tennessee%20high%20end%20residential%20luxury%20hardscaping&width=600&height=400&seq=svc7&orientation=landscape',
  },
];

export default function ServicesOverview() {
  return (
    <section className="bg-[#F7F4EE] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-[#4A7C59] mb-3 block">
              What We Do
            </span>
            <h2
              className="text-4xl lg:text-5xl font-bold text-[#1A1A1A] leading-tight"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Comprehensive<br />
              <em className="font-normal text-[#1E4D2B]">Landscaping Solutions</em>
            </h2>
          </div>
          <Link
            to="/services"
            className="flex items-center gap-2 text-[#C85A3F] font-semibold text-sm hover:gap-3 transition-all cursor-pointer whitespace-nowrap"
          >
            View All Services
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-arrow-right-line" />
            </div>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.slice(0, 4).map((svc) => (
            <ServiceCard key={svc.title} {...svc} />
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          {services.slice(4).map((svc) => (
            <ServiceCard key={svc.title} {...svc} />
          ))}
        </div>

        {/* CTA Row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="bg-[#1E4D2B] hover:bg-[#163a20] text-white font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            Get a Free Estimate
          </Link>
          <a
            href="tel:6155930904"
            className="flex items-center gap-2 border border-[#1E4D2B] text-[#1E4D2B] hover:bg-[#1E4D2B] hover:text-white font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-phone-line" />
            </div>
            Call (615) 593-0904
          </a>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon, title, desc, img }: {
  icon: string; title: string; desc: string; img: string;
}) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-1 transition-transform duration-300">
      <div className="w-full h-44 overflow-hidden">
        <img
          src={img}
          alt={`${title} Nashville TN`}
          title={`${title} - Green Matters Landscaping Nashville`}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 flex items-center justify-center bg-[#1E4D2B]/10 rounded-lg">
            <i className={`${icon} text-[#1E4D2B] text-lg`} />
          </div>
          <h3 className="font-bold text-[#1A1A1A] text-sm">{title}</h3>
        </div>
        <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
      </div>
    </div>
  );
}
