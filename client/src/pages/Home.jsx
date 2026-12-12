import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Star, ArrowRight, Ruler, Droplets, Clock, Heart, ChevronDown } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import SizeGuideModal from '../components/SizeGuideModal';
import productService from '../services/productService';
import logoImg from '../assets/logo.png';
import usePublicSettings from '../hooks/usePublicSettings';

const SIZE_CHART_ROWS = [
  { size: 'XS', thumb: '13 mm', index: '9 mm', middle: '10 mm', ring: '9 mm', pinky: '6 mm' },
  { size: 'S', thumb: '14 mm', index: '10 mm', middle: '11 mm', ring: '10 mm', pinky: '7 mm' },
  { size: 'M', thumb: '15 mm', index: '11 mm', middle: '12 mm', ring: '11 mm', pinky: '8 mm' },
  { size: 'L', thumb: '16 mm', index: '12 mm', middle: '13 mm', ring: '12 mm', pinky: '9 mm' },
];

const APPLICATION_STEPS = [
  {
    title: 'Push Back Cuticles',
    detail: 'Use the wooden cuticle pusher from your free prep kit to gently push back cuticles for a seamless edge.',
  },
  {
    title: 'Buff & Cleanse Nails',
    detail: 'Lightly buff the natural nail surface to remove shine, then wipe thoroughly with the included alcohol prep pad.',
  },
  {
    title: 'Apply Glue or Jelly Tabs',
    detail: 'Apply a thin drop of liquid nail glue for 2–3 week wear, or press on adhesive jelly tabs for weekend events.',
  },
  {
    title: 'Press & Hold Firmly',
    detail: 'Align each press-on nail at a 45-degree angle near the cuticle and press down firmly for 20–30 seconds.',
  },
];

const HOME_FAQS = [
  {
    id: 'faq-how-long-last',
    question: 'How long do Polished By Anshika handcrafted press-on nails last?',
    answer:
      'With proper nail prep using our complimentary prep kit and salon-grade nail glue, Polished By Anshika press-on nails last 2 to 3 weeks without lifting or chipping. If you prefer short-term wear for a single weekend or wedding event, use the included adhesive jelly tabs for 2 to 4 days of damage-free hold.',
  },
  {
    id: 'faq-reusable-safe',
    question: 'Are custom press-on nails reusable and safe for natural nails?',
    answer:
      'Yes, every Polished By Anshika set is handcrafted with multiple layers of durable builder gel, making them reusable up to 5 or more times. Unlike harsh salon acrylics, our press-on nails require no drilling or UV exposure on your nail bed, keeping your natural nails healthy, strong, and completely undamaged after gentle removal.',
  },
  {
    id: 'faq-choose-size',
    question: 'How do I choose the right press-on nail size in India?',
    answer:
      'Measure the widest part of each natural nail in millimeters using clear tape and a ruler, then match your readings to our XS, S, M, or L size chart. If your measurements fall between two sizes or vary across fingers, choose our Custom Size option at checkout for an exact, comfortable fit.',
  },
  {
    id: 'faq-free-prep-kit',
    question: 'What comes inside the free prep kit with every order?',
    answer:
      'Every Polished By Anshika press-on nail order includes a complete complimentary application kit at no extra cost. Inside your box, you receive salon-grade liquid nail glue, double-sided adhesive jelly tabs, a mini nail file, a gentle buffer block, a wooden cuticle pusher, and two alcohol prep pads for effortless home application.',
  },
  {
    id: 'faq-delivery-time',
    question: 'How long does custom press-on nail delivery take across India?',
    answer:
      'Because each set is hand-painted to order, production takes 2 to 4 business days before dispatch. Once shipped via our trusted courier partners, domestic delivery across India takes 3 to 6 business days depending on your pin code, with free shipping on orders above ₹499 and live tracking updates.',
  },
  {
    id: 'faq-custom-bridal',
    question: 'Can I order custom bridal or themed nail art designs?',
    answer:
      'Yes, we specialize in bespoke bridal, festive, and Y2K custom nail art tailored to your outfit and nail shape. Simply visit our Custom Order page, upload up to four inspiration photos, choose your preferred length and finish, and our nail artists will handcraft your personalized set to order.',
  },
];

export default function Home() {
  const { whatsappUrl, instagramUrl } = usePublicSettings();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [isSizeModalOpen, setIsSizeModalOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(HOME_FAQS[0].id);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prods = await productService.getFeaturedProducts();
        const prodList = Array.isArray(prods) ? prods : (prods?.data || prods?.products || []);
        setFeaturedProducts(Array.isArray(prodList) ? prodList : []);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoadingProducts(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-[#FDF8F4] text-[#3D2B1F] font-sans selection:bg-rose-500/20">
      {/* Skip to Main Content Link for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-rose-500 focus:text-white focus:rounded-lg focus:shadow-lg focus:font-medium"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main-content">
        {/* Hero Section */}
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0 z-0" aria-hidden="true">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] animate-pulse"></div>
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold-400/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-rose-300/5 rounded-full blur-[100px] animate-pulse delay-500"></div>
          </div>

          <div className="container mx-auto px-6 z-10 flex flex-col lg:flex-row items-center gap-12 pt-20">
            <div className="flex-1 text-center lg:text-left space-y-8">
              <div className="inline-flex items-center gap-2 bg-rose-500/10 text-rose-500 px-4 py-2 rounded-full text-sm font-medium border border-rose-500/20">
                <Sparkles size={16} aria-hidden="true" />
                Premium Handcrafted Press-On Nails
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight text-dark-800">
                <span className="block text-base md:text-xl font-sans font-semibold tracking-wide text-rose-500 mb-3">
                  Handcrafted Custom Press-On Nails in India —
                </span>
                Wear Art, <br />
                Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-gold-500">Beautiful.</span>
              </h1>
              <p id="hero-summary" className="text-lg md:text-xl text-dark-400 max-w-xl mx-auto lg:mx-0">
                Handcrafted, luxury press-on nails that look and feel like a professional salon manicure. Applied in minutes, lasts for weeks.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link to="/shop" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-rose-500 to-rose-400 hover:from-rose-600 hover:to-rose-500 text-white rounded-full font-medium transition-all shadow-glow-rose hover:shadow-lg">
                  Explore Collection
                </Link>
                <Link to="/custom-order" className="w-full sm:w-auto px-8 py-4 bg-transparent border border-rose-500/30 hover:bg-rose-500/5 text-rose-500 rounded-full font-medium transition-all">
                  Custom Order
                </Link>
              </div>
            </div>

            {/* Right Side — Logo Showcase */}
            <div className="flex-1 hidden lg:flex items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-rose-500/5 to-transparent rounded-full blur-3xl -z-10"></div>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-rose-500/20 to-gold-500/20 rounded-full blur-2xl animate-pulse"></div>
                <img
                  src={logoImg}
                  alt="Polished By Anshika — Handcrafted Custom Press-On Nails India"
                  width="384"
                  height="384"
                  loading="eager"
                  fetchPriority="high"
                  className="relative w-80 h-80 xl:w-96 xl:h-96 rounded-full object-cover border-4 border-white shadow-luxury"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Strip */}
        <section className="py-12 border-y border-rose-500/10 bg-white/50">
          <div className="container mx-auto px-6">
            <h2 id="why-polished-by-anshika" className="sr-only">
              Why Choose Polished By Anshika
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { id: 'feature-free-prep-kit', icon: Sparkles, title: 'Free Prep Kit', desc: 'Included with every order' },
                { id: 'feature-ultra-light-wear', icon: Droplets, title: 'Ultra-Light Wear', desc: 'Feels like natural nails' },
                { id: 'feature-lasts-2-3-weeks', icon: Clock, title: 'Lasts 2-3 Weeks', desc: 'Durable & reusable' },
                { id: 'feature-100-handcrafted', icon: Heart, title: '100% Handcrafted', desc: 'Made with love & care' },
              ].map((feature) => (
                <div key={feature.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-rose-100 hover:border-rose-200 hover:shadow-card transition-all">
                  <div className="p-3 bg-rose-50 rounded-xl text-rose-500">
                    <feature.icon size={24} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 id={feature.id} className="font-semibold text-dark-800">{feature.title}</h3>
                    <p className="text-sm text-dark-400">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-24 container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 id="trending-now" className="text-3xl md:text-4xl font-display font-bold mb-4 text-dark-800">Trending Now</h2>
              <p className="text-dark-400">Discover our most loved nail sets this week.</p>
            </div>
            <Link to="/shop" className="hidden sm:flex items-center gap-2 text-rose-500 hover:text-rose-600 transition-colors group">
              View All <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loadingProducts
              ? Array(4).fill(0).map((_, i) => <SkeletonCard key={i} />)
              : (Array.isArray(featuredProducts) ? featuredProducts : []).map((product) => (
                  <ProductCard key={product._id || product.id} product={product} />
                ))
            }
          </div>
        </section>

        {/* Size Guide CTA */}
        <section className="py-16">
          <div className="container mx-auto px-6">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#3D2B1F] to-[#522B32] border border-rose-500/20 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-luxury">
              <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-[80px]" aria-hidden="true"></div>
              <div className="relative z-10 flex items-center gap-6">
                <div className="p-4 bg-rose-500/20 rounded-full text-rose-300 hidden sm:block">
                  <Ruler size={32} aria-hidden="true" />
                </div>
                <div>
                  <h2 id="not-sure-about-your-size" className="text-2xl font-display font-bold mb-2 text-white">Not sure about your size?</h2>
                  <p className="text-linen-400 max-w-md">Use our simple size guide to find your perfect fit and ensure your nails look flawless and natural.</p>
                </div>
              </div>
              <button onClick={() => setIsSizeModalOpen(true)} className="relative z-10 whitespace-nowrap px-8 py-4 bg-white text-dark-800 font-semibold rounded-full hover:bg-linen-100 transition-colors shadow-lg">
                View Size Guide
              </button>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-white/50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 id="flawless-nails-in-4-steps" className="text-3xl md:text-4xl font-display font-bold mb-4 text-dark-800">Flawless Nails in 4 Steps</h2>
              <p className="text-dark-400">Your journey to a perfect manicure at home.</p>
            </div>

            <div className="relative grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-rose-500/30 to-transparent -translate-y-1/2 z-0" aria-hidden="true"></div>
              {[
                { id: 'step-01-measure', num: '01', title: 'Measure', desc: 'Find your perfect size using our guide' },
                { id: 'step-02-choose', num: '02', title: 'Choose', desc: 'Pick your favorite design & shape' },
                { id: 'step-03-prep', num: '03', title: 'Prep', desc: 'Use included kit for a clean base' },
                { id: 'step-04-apply', num: '04', title: 'Apply', desc: 'Press on and slay all day' },
              ].map((step) => (
                <div key={step.id} className="relative z-10 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-rose-200 flex items-center justify-center text-xl font-display font-bold text-rose-500 mb-6 group-hover:scale-110 group-hover:bg-rose-500 group-hover:text-white group-hover:border-rose-500 transition-all shadow-card">
                    {step.num}
                  </div>
                  <h3 id={step.id} className="text-xl font-bold mb-2 text-dark-800">{step.title}</h3>
                  <p className="text-dark-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 container mx-auto px-6">
          <h2 id="loved-by-queens" className="text-3xl md:text-4xl font-display font-bold mb-12 text-center text-dark-800">Loved by Queens</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah J.', text: 'Honestly the best press-ons I\'ve ever used. They look exactly like acrylics and lasted me almost 3 weeks!' },
              { name: 'Priya M.', text: 'The custom sizing is a game changer. No more filing down edges. The art is so precise and beautiful.' },
              { name: 'Elena R.', text: 'I wore the Glazed Donut set for my wedding and got so many compliments. Highly recommend Polished By Anshika!' },
            ].map((review, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white border border-rose-100 shadow-card hover:shadow-card-hover transition-all relative">
                <div className="flex gap-1 text-gold-500 mb-6" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, j) => <Star key={j} size={18} fill="currentColor" aria-hidden="true" />)}
                </div>
                <p className="text-dark-500 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="font-semibold text-rose-500">- {review.name}</div>
              </div>
            ))}
          </div>
        </section>

        {/* AEO Content Section: Size Chart, Application Guide & Buyer FAQs */}
        <section id="faq-sizing-section" className="py-24 bg-white/60 border-t border-rose-100">
          <div className="container mx-auto px-6 max-w-6xl space-y-16">
            <div className="text-center max-w-3xl mx-auto">
              <h2 id="press-on-nail-sizing-and-faqs" className="text-3xl md:text-4xl font-display font-bold mb-4 text-dark-800">
                Press-On Nail Sizing, Application &amp; FAQs
              </h2>
              <p className="text-dark-400">
                Everything you need to measure your nails accurately, apply your set at home in minutes, and shop with confidence across India.
              </p>
              <p className="text-xs text-dark-300 mt-3">
                Last updated: <time dateTime="2026-12-13">December 13, 2026</time>
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
              {/* a) 5-Finger Press-On Nail Size Chart Table */}
              <div className="bg-white rounded-3xl border border-rose-100 p-6 md:p-8 shadow-card">
                <h3 id="five-finger-press-on-nail-size-chart" className="text-2xl font-display font-bold mb-2 text-dark-800">
                  5-Finger Press-On Nail Size Chart (mm)
                </h3>
                <p className="text-sm text-dark-400 mb-6">
                  Standard nail bed widths measured horizontally across the widest part of each nail.
                </p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="border-b border-rose-100 bg-rose-50/60 text-dark-800">
                        <th scope="col" className="py-3 px-3 font-semibold rounded-tl-xl">Size</th>
                        <th scope="col" className="py-3 px-3 font-semibold">Thumb</th>
                        <th scope="col" className="py-3 px-3 font-semibold">Index</th>
                        <th scope="col" className="py-3 px-3 font-semibold">Middle</th>
                        <th scope="col" className="py-3 px-3 font-semibold">Ring</th>
                        <th scope="col" className="py-3 px-3 font-semibold rounded-tr-xl">Pinky</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-rose-50 text-dark-600">
                      {SIZE_CHART_ROWS.map((row) => (
                        <tr key={row.size} className="hover:bg-rose-50/30 transition-colors">
                          <th scope="row" className="py-3 px-3 font-bold text-rose-500">{row.size}</th>
                          <td className="py-3 px-3">{row.thumb}</td>
                          <td className="py-3 px-3">{row.index}</td>
                          <td className="py-3 px-3">{row.middle}</td>
                          <td className="py-3 px-3">{row.ring}</td>
                          <td className="py-3 px-3">{row.pinky}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* b) Step-by-Step Application Guide */}
              <div className="bg-white rounded-3xl border border-rose-100 p-6 md:p-8 shadow-card">
                <h3 id="how-to-apply-press-on-nails-at-home" className="text-2xl font-display font-bold mb-2 text-dark-800">
                  How to Apply Press-On Nails at Home
                </h3>
                <p className="text-sm text-dark-400 mb-6">
                  Follow these 4 simple steps using your free prep kit for a long-lasting salon finish.
                </p>
                <ol className="space-y-4 list-decimal list-inside text-dark-700">
                  {APPLICATION_STEPS.map((item, idx) => (
                    <li key={idx} className="p-3 rounded-2xl bg-[#FDF8F4] border border-rose-100/80">
                      <span className="font-semibold text-dark-800">{item.title}:</span>{' '}
                      <span className="text-sm text-dark-500">{item.detail}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* c) Buyer-Intent FAQ Accordion */}
            <div className="max-w-4xl mx-auto">
              <h3 id="frequently-asked-questions" className="text-2xl md:text-3xl font-display font-bold mb-6 text-center text-dark-800">
                Frequently Asked Questions
              </h3>
              <div className="space-y-4">
                {HOME_FAQS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded-2xl bg-white border border-rose-100 shadow-card overflow-hidden transition-all"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={faq.id}
                        className="w-full flex items-center justify-between gap-4 p-5 text-left font-semibold text-dark-800 hover:text-rose-500 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={20}
                          aria-hidden="true"
                          className={`shrink-0 text-rose-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      <div
                        id={faq.id}
                        className={`px-5 text-sm text-dark-500 leading-relaxed transition-all ${
                          isOpen ? 'pb-5 block' : 'hidden'
                        }`}
                      >
                        {faq.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Footer */}
        <section className="py-24 border-t border-rose-100 text-center bg-gradient-to-b from-transparent to-rose-50/50">
          <div className="container mx-auto px-6">
            <h2 id="ready-for-your-new-look" className="text-4xl md:text-5xl font-display font-bold mb-6 text-dark-800">Ready for your new look?</h2>
            <p className="text-xl text-dark-400 mb-10 max-w-2xl mx-auto">Follow us on Instagram for daily nail inspo or message us on WhatsApp for quick support.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a href={instagramUrl} target="_blank" rel="noreferrer" className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white rounded-full font-medium transition-all shadow-lg">
                Follow on Instagram
              </a>
              <a href={whatsappUrl} target="_blank" rel="noreferrer" className="px-8 py-4 bg-[#25D366] hover:bg-[#20b958] text-white rounded-full font-medium transition-all shadow-lg">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <SizeGuideModal isOpen={isSizeModalOpen} onClose={() => setIsSizeModalOpen(false)} />
    </div>
  );
}
