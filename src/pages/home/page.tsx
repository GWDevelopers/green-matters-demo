import Navbar from '../../components/feature/Navbar';
import Footer from '../../components/feature/Footer';
import Hero from './components/Hero';
import ServicesOverview from './components/ServicesOverview';
import TrustIndicators from './components/TrustIndicators';
import CTABanner from './components/CTABanner';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Navbar />
      <main>
        <Hero />
        <ServicesOverview />
        <TrustIndicators />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
