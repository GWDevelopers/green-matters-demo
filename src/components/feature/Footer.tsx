import { Link } from 'react-router-dom';

const LOGO_URL = 'https://static.readdy.ai/image/8054a7de0b572fc3037c5f8704bad458/736734e6a52fcc0235b507a306be8d4e.jpeg';

const serviceLinks = [
  'Lawn Care',
  'Lawn Aeration & Overseeding',
  'Sod Installation',
  'Grading & Land Preparation',
  'Plant Installation',
  'Land Clearing',
  'Hardscaping',
];

const serviceAreas = [
  'Nashville, TN',
  'Mount Juliet, TN',
  'Smyrna, TN',
  'Lebanon, TN',
  'Antioch, TN',
  'Brentwood, TN',
  'Franklin, TN',
];

export default function Footer() {
  return (
    <footer className="bg-[#141F14] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center">
                <img
                  src={LOGO_URL}
                  alt="Green Matters Landscaping"
                  className="w-12 h-12 object-contain rounded-none"
                />
              </div>
              <div>
                <span className="font-bold text-lg block" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Green Matters
                </span>
                <span className="text-xs tracking-widest text-green-400">Landscaping</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Nashville&apos;s trusted landscaping company. Quality work at a great price — excellent customer service and reliability.
            </p>
            <a
              href="tel:6155930904"
              className="flex items-center gap-2 text-[#C85A3F] font-semibold text-sm hover:text-[#e06b4a] transition-colors cursor-pointer"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-phone-fill text-base" />
              </div>
              (615) 593-0904
            </a>
            <div className="text-gray-500 text-xs mt-2 space-y-0.5">
              <p>Mon – Fri: 7:30 AM – 4 PM</p>
              <p>Sat – Sun: Closed</p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-5">
              <a id="footer-nav">Quick Links</a>
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-2"
                    rel="nofollow"
                  >
                    <div className="w-3 h-3 flex items-center justify-center">
                      <i className="ri-arrow-right-s-line text-xs text-[#C85A3F]" />
                    </div>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-5">
              <a id="footer-services">Our Services</a>
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((svc) => (
                <li key={svc}>
                  <Link
                    to="/services"
                    className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-2"
                    rel="nofollow"
                  >
                    <div className="w-3 h-3 flex items-center justify-center">
                      <i className="ri-leaf-line text-xs text-[#4A7C59]" />
                    </div>
                    {svc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-widest text-gray-300 mb-5">
              <a id="footer-areas">Service Areas</a>
            </h4>
            <ul className="flex flex-col gap-3">
              {serviceAreas.map((area) => (
                <li key={area} className="text-sm text-gray-400 flex items-center gap-2">
                  <div className="w-3 h-3 flex items-center justify-center">
                    <i className="ri-map-pin-2-line text-xs text-[#4A7C59]" />
                  </div>
                  {area}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Green Matters Landscaping. All rights reserved. Nashville, TN
          </p>
          <p className="text-gray-600 text-xs">
            Landscaping Nashville TN | Lawn Care Nashville | Landscaping Services Nashville
          </p>
        </div>
      </div>
    </footer>
  );
}
