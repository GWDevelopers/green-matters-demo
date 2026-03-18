import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';

const FORM_URL = 'https://readdy.ai/api/form/d6tda8cj8d20juc901rg';

const HOURS = [
  { day: 'Monday', hours: '7:30 AM – 4 PM', open: true },
  { day: 'Tuesday', hours: '7:30 AM – 4 PM', open: true },
  { day: 'Wednesday', hours: '7:30 AM – 4 PM', open: true },
  { day: 'Thursday', hours: '7:30 AM – 4 PM', open: true },
  { day: 'Friday', hours: '7:30 AM – 4 PM', open: true },
  { day: 'Saturday', hours: 'Closed', open: false },
  { day: 'Sunday', hours: 'Closed', open: false },
];

const serviceAreas = [
  'Nashville, TN',
  'Mount Juliet, TN',
  'Smyrna, TN',
  'Lebanon, TN',
  'Antioch, TN',
  'Brentwood, TN',
  'Franklin, TN',
  'Surrounding TN Areas',
];

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    if (!formState.name.trim() || !formState.phone.trim() || !formState.message.trim()) {
      setError('Please fill in your name, phone, and message.');
      return;
    }

    if (formState.message.length > 500) {
      setError('Message cannot exceed 500 characters.');
      return;
    }

    setSubmitting(true);
    try {
      const params = new URLSearchParams();
      params.append('name', formState.name);
      params.append('phone', formState.phone);
      params.append('message', formState.message);

      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormState({ name: '', phone: '', message: '' });
      } else {
        setError('Something went wrong. Please call us directly at (615) 593-0904.');
      }
    } catch {
      setError('Something went wrong. Please call us directly at (615) 593-0904.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* Page Hero */}
      <section className="relative bg-[#1E4D2B] pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://readdy.ai/api/search-image?query=beautiful%20green%20landscaping%20garden%20plant%20outdoor%20Nashville%20Tennessee%20professional%20clean%20fresh%20natural&width=1440&height=400&seq=contacthero&orientation=landscape"
            alt=""
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 text-center">
          <nav className="text-green-300/70 text-sm mb-5">
            <Link to="/" className="hover:text-white transition-colors cursor-pointer">Home</Link>
            <span className="mx-2">&rsaquo;</span>
            <span className="text-white">Contact</span>
          </nav>
          <h1
            className="text-white text-5xl lg:text-6xl font-bold mb-5"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Contact Us
          </h1>
          <p className="text-green-200/80 text-lg max-w-xl mx-auto">
            Ready for a free estimate? Get in touch with Nashville&apos;s trusted landscaping team today.
          </p>
        </div>
      </section>

      <main className="bg-[#F7F4EE]">
        {/* Contact Split Section */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="flex flex-col lg:flex-row gap-10">

              {/* Left — Info Panel */}
              <div className="lg:w-5/12 flex flex-col gap-6">
                {/* Phone Call Box */}
                <div className="bg-[#1E4D2B] rounded-3xl p-8 text-white">
                  <span className="text-xs font-semibold uppercase tracking-widest text-green-300 mb-4 block">
                    Call Us Directly
                  </span>
                  <p
                    className="text-4xl font-bold mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    (615) 593-0904
                  </p>
                  <p className="text-green-200/70 text-sm mb-6">Monday – Friday: 7:30 AM – 4 PM</p>
                  <a
                    href="tel:6155930904"
                    className="flex items-center justify-center gap-2 w-full bg-[#C85A3F] hover:bg-[#b34d34] text-white font-semibold px-6 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-phone-fill" />
                    </div>
                    Tap to Call Now
                  </a>
                  <p className="text-green-300/50 text-xs text-center mt-3">Free Estimates Available</p>
                </div>

                {/* Address & Hours */}
                <div className="bg-white rounded-3xl p-7">
                  <h3 className="font-bold text-[#1A1A1A] mb-5">Business Info</h3>
                  <div className="flex flex-col gap-5">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 flex items-center justify-center bg-[#1E4D2B]/10 rounded-lg flex-shrink-0 mt-0.5">
                        <i className="ri-map-pin-2-line text-[#1E4D2B]" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1">Address</span>
                        <span className="text-gray-700 text-sm font-medium">712 Greymont Dr</span>
                        <br />
                        <span className="text-gray-700 text-sm">Nashville, TN 37217</span>
                        <br />
                        <a
                          href="https://maps.google.com/?q=712+Greymont+Dr+Nashville+TN+37217"
                          target="_blank"
                          rel="nofollow noopener noreferrer"
                          className="text-[#C85A3F] text-xs font-semibold hover:underline cursor-pointer mt-1 inline-block"
                        >
                          Get Directions &rarr;
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 flex items-center justify-center bg-[#1E4D2B]/10 rounded-lg flex-shrink-0 mt-0.5">
                        <i className="ri-building-2-line text-[#1E4D2B]" />
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide block mb-1">Service Type</span>
                        <span className="text-gray-700 text-sm">Residential &amp; Commercial</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-white rounded-3xl p-7">
                  <h3 className="font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-time-line text-[#1E4D2B]" />
                    </div>
                    Hours of Operation
                  </h3>
                  <div className="flex flex-col gap-2">
                    {HOURS.map(({ day, hours, open }) => (
                      <div key={day} className="flex items-center justify-between py-1.5 border-b border-gray-50 last:border-0">
                        <span className={`text-sm font-medium ${open ? 'text-gray-700' : 'text-gray-400'}`}>{day}</span>
                        <span className={`text-sm font-semibold ${open ? 'text-[#1E4D2B]' : 'text-gray-400'}`}>{hours}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Service Areas */}
                <div className="bg-white rounded-3xl p-7">
                  <h3 className="font-bold text-[#1A1A1A] mb-5 flex items-center gap-2">
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-map-pin-2-fill text-[#C85A3F]" />
                    </div>
                    Service Areas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="text-xs text-[#1E4D2B] bg-[#1E4D2B]/10 px-3 py-1.5 rounded-full font-medium"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right — Form */}
              <div className="lg:w-7/12">
                <div className="bg-white rounded-3xl p-8 lg:p-10">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#4A7C59] mb-3 block">
                    Free Estimate Request
                  </span>
                  <h2
                    className="text-2xl lg:text-3xl font-bold text-[#1A1A1A] mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Get Your Free Estimate
                  </h2>
                  <p className="text-gray-400 text-sm mb-8">
                    Fill out the form below and we&apos;ll get back to you promptly. Or call us directly at (615) 593-0904.
                  </p>

                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 flex items-center justify-center bg-[#1E4D2B]/10 rounded-full mx-auto mb-5">
                        <i className="ri-checkbox-circle-fill text-[#1E4D2B] text-3xl" />
                      </div>
                      <h3 className="font-bold text-[#1A1A1A] text-xl mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
                        Message Sent!
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">
                        Thank you for reaching out! We&apos;ll get back to you shortly. For immediate assistance, call{' '}
                        <strong>(615) 593-0904</strong>.
                      </p>
                      <button
                        onClick={() => setSubmitted(false)}
                        className="text-[#C85A3F] font-semibold text-sm cursor-pointer hover:underline"
                      >
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSubmit}
                      data-readdy-form
                      id="green-matters-contact-form"
                      className="flex flex-col gap-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 block" htmlFor="name">
                            Full Name *
                          </label>
                          <input
                            id="name"
                            type="text"
                            name="name"
                            value={formState.name}
                            onChange={handleChange}
                            placeholder="John Smith"
                            className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-700 focus:outline-none focus:border-[#1E4D2B] transition-colors placeholder-gray-300"
                            required
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 block" htmlFor="phone">
                            Phone Number *
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={formState.phone}
                            onChange={handleChange}
                            placeholder="(615) 000-0000"
                            className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-700 focus:outline-none focus:border-[#1E4D2B] transition-colors placeholder-gray-300"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2 flex justify-between" htmlFor="message">
                          <span>Message / Service Needed *</span>
                          <span className={formState.message.length > 450 ? 'text-[#C85A3F]' : 'text-gray-300'}>
                            {formState.message.length}/500
                          </span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formState.message}
                          onChange={handleChange}
                          placeholder="Tell us about your landscaping needs, property size, and preferred service..."
                          rows={6}
                          maxLength={500}
                          className="w-full border border-gray-200 rounded-xl px-4 py-3.5 text-sm text-gray-700 focus:outline-none focus:border-[#1E4D2B] transition-colors placeholder-gray-300 resize-none"
                          required
                        />
                      </div>

                      {error && (
                        <p className="text-[#C85A3F] text-sm bg-[#C85A3F]/10 px-4 py-3 rounded-lg">{error}</p>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full flex items-center justify-center gap-2 bg-[#C85A3F] hover:bg-[#b34d34] disabled:opacity-60 text-white font-semibold px-8 py-4 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {submitting ? (
                          <>
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-loader-4-line animate-spin" />
                            </div>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message
                            <div className="w-5 h-5 flex items-center justify-center">
                              <i className="ri-send-plane-2-line" />
                            </div>
                          </>
                        )}
                      </button>

                      <p className="text-center text-gray-400 text-xs">
                        Or call us directly:{' '}
                        <a href="tel:6155930904" className="text-[#1E4D2B] font-semibold hover:underline cursor-pointer">
                          (615) 593-0904
                        </a>
                      </p>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Google Maps Section */}
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <div className="bg-white rounded-3xl overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 flex items-center justify-center bg-[#1E4D2B]/10 rounded-xl">
                    <i className="ri-map-pin-2-fill text-[#1E4D2B] text-lg" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#1A1A1A] text-sm">712 Greymont Dr, Nashville, TN 37217</h3>
                    <p className="text-gray-400 text-xs">Green Matters Landscaping — Serving Nashville &amp; Surrounding Areas</p>
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=712+Greymont+Dr+Nashville+TN+37217"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="text-[#C85A3F] text-xs font-semibold hover:underline cursor-pointer whitespace-nowrap"
                >
                  Open in Google Maps
                </a>
              </div>
              <div className="w-full h-96">
                <iframe
                  title="Green Matters Landscaping Nashville TN Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3222.5!2d-86.71!3d36.104!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8864672b1a06c68b%3A0x1!2s712+Greymont+Dr%2C+Nashville%2C+TN+37217!5e0!3m2!1sen!2sus!4v1700000000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  aria-label="Google Maps showing 712 Greymont Dr Nashville TN for Green Matters Landscaping"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
