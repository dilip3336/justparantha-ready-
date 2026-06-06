/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Heart, 
  Coins, 
  ShieldCheck, 
  Zap, 
  Users, 
  Phone, 
  MapPin, 
  Clock, 
  Star, 
  Send, 
  CheckCircle2, 
  ChevronRight, 
  X, 
  Menu, 
  MessageSquare,
  UtensilsCrossed,
  Volume2,
  Award,
  Flame
} from 'lucide-react';

import { DISHES, VALUE_PROPS, REVIEWS, GALLERY_ITEMS, HERO_IMAGE, STOREFRONT_IMAGE } from './data';
import { Dish, Review, InquiryFormInput } from './types';

export default function App() {
  // Navigation & UI States
  const [activeCategory, setActiveCategory] = useState<'all' | 'parantha' | 'curry' | 'beverage'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeGalleryType, setActiveGalleryType] = useState<'all' | 'food' | 'ambience'>('all');
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null);

  // Form States
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryMessage, setInquiryMessage] = useState('Hi Just Parantha, I would love to visit and order some paranthas!');
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submittedInquiries, setSubmittedInquiries] = useState<InquiryFormInput[]>([]);

  // Interactive Live Reviews State
  const [allReviews, setAllReviews] = useState<Review[]>(REVIEWS);
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Helpers
  const filteredDishes = activeCategory === 'all' 
    ? DISHES 
    : DISHES.filter(dish => dish.category === activeCategory);

  const filteredGallery = activeGalleryType === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === activeGalleryType);

  // Handling Form Submission
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;

    const newInquiry: InquiryFormInput = {
      name: inquiryName,
      phone: inquiryPhone,
      message: inquiryMessage
    };

    setSubmittedInquiries([newInquiry, ...submittedInquiries]);
    setFormSubmitted(true);
    
    // Clear inputs after success
    setInquiryName('');
    setInquiryPhone('');
  };

  // Handling Review Submission
  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewName.trim() || !newReviewText.trim()) return;

    const userReview: Review = {
      id: `user-${Date.now()}`,
      name: newReviewName,
      rating: newReviewRating,
      text: newReviewText,
      date: 'Today',
      avatar: newReviewName.slice(0, 2).toUpperCase(),
      verified: true
    };

    setAllReviews([userReview, ...allReviews]);
    setReviewSubmitted(true);
    setNewReviewName('');
    setNewReviewText('');
    setNewReviewRating(5);
    
    setTimeout(() => {
      setReviewSubmitted(false);
      setShowReviewForm(false);
    }, 3000);
  };

  // Resolving Lucide Icons based on dataset string name
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-brand-orange" id="icon-sparkles" />;
      case 'Heart': return <Heart className="w-6 h-6 text-brand-orange" id="icon-heart" />;
      case 'Coins': return <Coins className="w-6 h-6 text-brand-orange" id="icon-coins" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-brand-orange" id="icon-shield" />;
      case 'Zap': return <Zap className="w-6 h-6 text-brand-orange" id="icon-zap" />;
      case 'Users': return <Users className="w-6 h-6 text-brand-orange" id="icon-users" />;
      default: return <Sparkles className="w-6 h-6 text-brand-orange" id="icon-default" />;
    }
  };

  return (
    <div className="min-h-screen bg-brand-cream text-brand-charcoal font-sans antialiased selection:bg-brand-orange/20 selection:text-brand-brown">
      
      {/* 1. TOP INFO ALERTER */}
      <div className="bg-brand-brown text-brand-cream/90 text-xs py-2.5 px-4 font-medium tracking-wide text-center flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-6 border-b border-brand-orange/20">
        <span className="flex items-center gap-2 justify-center">
          <span className="inline-block w-2 bg-brand-orange rounded-full animate-ping h-2"></span>
          <Flame className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
          <span className="uppercase text-[10.5px] font-bold tracking-wider text-brand-orange">Authentic Punjabi Taste</span>
        </span>
        <span className="hidden sm:inline text-brand-orange/40">|</span>
        <span className="flex items-center gap-1.5 justify-center">
          <MapPin className="w-3.5 h-3.5 text-brand-orange" />
          <span>Road No. 12, Banjara Hills, Hyderabad</span>
        </span>
        <span className="hidden sm:inline text-brand-orange/40">|</span>
        <span className="flex items-center gap-1.5 justify-center">
          <Clock className="w-3.5 h-3.5 text-brand-orange" />
          <span>Open Daily: 7:00 AM – 11:00 PM</span>
        </span>
      </div>

      {/* 2. STICKY NAVBAR */}
      <header className="sticky top-0 z-40 bg-brand-cream/95 backdrop-blur-md border-b border-brand-orange/10 transition-shadow duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 sm:h-20 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="bg-brand-orange p-1.5 sm:p-2 rounded-xl text-brand-cream transition-transform group-hover:rotate-12 duration-300 shadow-sm shadow-brand-orange/35 flex items-center justify-center">
              <UtensilsCrossed className="w-5 h-5 sm:w-6 sm:h-6" id="nav-logo-icon" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5 leading-none">
                <span className="font-display font-extrabold text-lg sm:text-2xl tracking-tight text-brand-brown">
                  JUST <span className="text-brand-orange">PARANTHA</span>
                </span>
                <span className="inline-flex items-center justify-center w-3.5 h-3.5 border border-green-600 rounded-sm p-0.5 bg-white shrink-0" title="100% Pure Veg">
                  <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                </span>
              </div>
              <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-green-700 font-mono flex items-center gap-1">
                <span>100% PURE VEG</span>
                <span className="text-brand-orange/45">•</span>
                <span className="text-brand-orange">PUNJABI DHABA</span>
              </span>
            </div>
          </a>

          {/* Desktop Nav Actions */}
          <nav className="hidden lg:flex items-center gap-8">
            <a href="#about" className="font-medium text-sm text-brand-brown/80 hover:text-brand-orange transition-colors">About</a>
            <a href="#menu" className="font-medium text-sm text-brand-brown/80 hover:text-brand-orange transition-colors">Dishes</a>
            <a href="#why-love-us" className="font-medium text-sm text-brand-brown/80 hover:text-brand-orange transition-colors">Why Just Parantha</a>
            <a href="#gallery" className="font-medium text-sm text-brand-brown/80 hover:text-brand-orange transition-colors">Our Gallery</a>
            <a href="#reviews" className="font-medium text-sm text-brand-brown/80 hover:text-brand-orange transition-colors">Customer Reviews</a>
            <a href="#location" className="font-medium text-sm text-brand-brown/80 hover:text-brand-orange transition-colors">Timing &amp; Map</a>
          </nav>

          {/* Contact CTAs */}
          <div className="hidden sm:flex items-center gap-4">
            <a 
              href="tel:8284085067" 
              className="px-4 py-2 rounded-xl border-2 border-brand-orange/30 text-brand-brown hover:bg-brand-orange hover:border-brand-orange hover:text-brand-cream font-display font-medium text-sm transition-all flex items-center gap-1.5"
            >
              <Phone className="w-4 h-4" id="nav-tel-icon" />
              Call 82840 85067
            </a>
            <a 
              href="#contact" 
              className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orange/90 text-brand-cream font-display font-semibold text-sm transition-all shadow-md shadow-brand-orange/20"
            >
              Send Inquiry
            </a>
          </div>

          {/* Mobile Hamburguer Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <a 
              href="tel:8284085067" 
              className="p-2 bg-brand-orange/10 hover:bg-brand-orange/20 text-brand-orange rounded-xl transition-colors sm:hidden"
            >
              <Phone className="w-5 h-5" id="nav-mobile-tel" />
            </a>
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-brand-brown/5 text-brand-brown rounded-xl transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" id="nav-close" /> : <Menu className="w-6 h-6" id="nav-open" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-cream border-b border-brand-orange/10 overflow-hidden absolute z-30 w-full shadow-lg"
          >
            <div className="px-4 pt-3 pb-6 flex flex-col gap-4">
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-lg hover:bg-brand-orange/10 font-medium text-brand-brown transition-all"
              >
                About Restaurant
              </a>
              <a 
                href="#menu" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-lg hover:bg-brand-orange/10 font-medium text-brand-brown transition-all"
              >
                Signature Dishes Menu
              </a>
              <a 
                href="#why-love-us" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-lg hover:bg-brand-orange/10 font-medium text-brand-brown transition-all"
              >
                Why People Love Us
              </a>
              <a 
                href="#gallery" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-lg hover:bg-brand-orange/10 font-medium text-brand-brown transition-all"
              >
                Photo Gallery
              </a>
              <a 
                href="#reviews" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-lg hover:bg-brand-orange/10 font-medium text-brand-brown transition-all"
              >
                Customer Reviews
              </a>
              <a 
                href="#location" 
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-4 rounded-lg hover:bg-brand-orange/10 font-medium text-brand-brown transition-all"
              >
                Timing &amp; Store Location
              </a>

              <hr className="border-brand-brown/10 my-1" />

              <div className="grid grid-cols-2 gap-3">
                <a 
                  href="tel:8284085067" 
                  className="py-3 px-4 rounded-xl border border-brand-orange text-center font-display font-bold text-sm text-brand-orange bg-brand-orange/5 hover:bg-brand-orange transition-all hover:text-brand-cream"
                >
                  Call Now
                </a>
                <a 
                  href="#contact" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 px-4 rounded-xl bg-brand-orange text-center font-display font-bold text-sm text-brand-cream hover:bg-brand-orange/90 transition-all"
                >
                  Send Inquiry
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-10 pb-16 sm:py-24 lg:py-32">
        {/* Soft background textures */}
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-brand-orange/5 rounded-full blur-3xl z-0 pointer-events-none"></div>
        <div className="absolute bottom-10 right-0 w-96 h-96 bg-brand-brown/5 rounded-full blur-3xl z-0 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              
              {/* Giant Catchy Badge */}
              <div className="inline-flex flex-wrap items-center gap-2.5 bg-green-50 text-green-800 px-4 py-2 rounded-2xl text-xs sm:text-sm font-black uppercase tracking-wider mb-6 border-2 border-green-600/35 select-none shadow-sm shadow-green-100">
                <span className="inline-flex items-center justify-center w-5 h-5 border-2 border-green-600 rounded-sm p-0.5 bg-white shrink-0">
                  <span className="w-2.5 h-2.5 bg-green-600 rounded-full animate-pulse"></span>
                </span>
                <span>100% Pure Veg</span>
                <span className="text-brand-orange font-bold text-base select-none">•</span>
                <span className="text-brand-orange font-extrabold tracking-wide">Authentic Punjabi Dhaba</span>
              </div>

              {/* Title */}
              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-brand-brown leading-tight sm:leading-none mb-6">
                <span className="text-brand-orange relative inline-block">
                  Just Paranthas
                  <svg className="absolute w-full h-3 left-0 -bottom-1 text-brand-orange/35" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="transparent"/>
                  </svg>
                </span> <br />
                Taste, 100% Pure Veg.
              </h1>

              {/* Subheadline */}
              <p className="text-base sm:text-lg lg:text-xl text-brand-charcoal/85 max-w-xl mb-10 leading-relaxed font-sans">
                Serving authentic, comforting, stuffing-loaded North Indian food in the heart of Banjara Hills. Roasted live on tawa and brushed with fresh golden ghee.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
                <a 
                  href="#menu" 
                  className="px-8 py-4 bg-brand-orange hover:bg-brand-orange/90 text-brand-cream text-center font-display font-extrabold rounded-2xl shadow-xl shadow-brand-orange/30 transition-all hover:-translate-y-0.5 duration-200 text-base"
                >
                  View Restaurant Menu
                </a>
                <a 
                  href="#location" 
                  className="px-6 py-4 bg-brand-beige/50 hover:bg-brand-beige text-brand-brown text-center font-display font-medium rounded-2xl transition-all flex items-center justify-center gap-2 border border-brand-orange/10 text-sm"
                >
                  <MapPin className="w-4 h-4 text-brand-orange" id="hero-map-pin" />
                  Get Directions
                </a>
                <a 
                  href="tel:8284085067" 
                  className="px-6 py-4 bg-transparent hover:bg-brand-orange/5 text-brand-brown text-center font-display font-medium rounded-2xl transition-all flex items-center justify-center gap-2 border border-brand-brown/20 text-sm"
                >
                  <Phone className="w-4 h-4 text-brand-orange" id="hero-phone-cta" />
                  Call Now
                </a>
              </div>

              {/* Quick Info Accents */}
              <div className="grid grid-cols-3 gap-6 sm:gap-10 border-t border-brand-orange/20 mt-12 pt-8 w-full">
                <div>
                  <span className="block font-display font-black text-2xl sm:text-3xl text-brand-orange leading-none">100%</span>
                  <span className="text-xs font-semibold text-brand-brown/70 tracking-wider">PURE VEGETARIAN</span>
                </div>
                <div>
                  <span className="block font-display font-black text-2xl sm:text-3xl text-brand-orange leading-none">Fresh</span>
                  <span className="text-xs font-semibold text-brand-brown/70 tracking-wider">MADE TO ORDER</span>
                </div>
                <div>
                  <span className="block font-display font-black text-2xl sm:text-3xl text-brand-orange leading-none">₹80+</span>
                  <span className="text-xs font-semibold text-brand-brown/70 tracking-wider">SUPER BUDGET RANGE</span>
                </div>
              </div>

            </div>

            {/* Right Interactive Card / Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-brand-orange/10 rounded-2xl transform rotate-3 scale-105 z-0 blur-md"></div>
              
              {/* Main Styled Photo Card */}
              <div className="bg-white rounded-3xl p-3 sm:p-4 shadow-xl border border-brand-orange/10 relative z-10 transform -rotate-1 transition-all duration-500 hover:rotate-0 hover:scale-[1.02]">
                <img 
                  src={HERO_IMAGE} 
                  alt="Famous Stuffed Parantha on Plate served with butter, chutney and dahi" 
                  referrerPolicy="no-referrer"
                  className="rounded-2xl w-full h-80 sm:h-96 object-cover object-center shadow-inner"
                />
                
                {/* Floating tags */}
                <div className="absolute top-8 left-8 bg-brand-brown text-brand-cream py-1.5 px-3.5 rounded-full text-xs font-bold shadow-md uppercase tracking-wider font-mono flex items-center gap-1">
                  <span className="inline-block w-2 bg-green-500 rounded-full h-2"></span>
                  Must Try
                </div>

                <div className="absolute -bottom-5 -right-5 sm:bottom-6 sm:right-6 bg-brand-orange text-brand-cream p-4 rounded-2xl shadow-lg border-2 border-brand-cream max-w-[200px] flex items-center gap-3">
                  <div className="bg-white/20 p-2 rounded-xl">
                    <Award className="w-6 h-6 text-brand-cream" id="hero-award" />
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold uppercase tracking-wider font-display">Bestseller</span>
                    <span className="text-sm font-black leading-tight">Aloo Paneer Parantha</span>
                  </div>
                </div>
              </div>



            </div>

          </div>
        </div>
      </section>

      {/* 1.5 HIGH-IMPACT DHABA EXPERIENCE BELT */}
      <section className="bg-brand-brown text-brand-cream py-6 overflow-hidden relative shadow-lg border-y-2 border-brand-orange/35 select-none">
        {/* Abstract decorative blur elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-xl animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4">
            
            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              {/* Clean green pure veg sign - bigger */}
              <div className="inline-flex items-center justify-center w-12 h-12 border-4 border-green-500 rounded-lg p-1.5 bg-white shrink-0 shadow-md">
                <div className="w-5 h-5 bg-green-500 rounded-full animate-ping"></div>
              </div>
              <div>
                <h4 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight uppercase leading-none">
                  100% Pure Vegetarian Kitchen
                </h4>
                <p className="text-brand-orange font-mono text-xs font-bold uppercase tracking-widest mt-1">
                  Absolutely NO Eggs • NO Meat • Strictly Pure &amp; Hygiene Assured
                </p>
              </div>
            </div>

            <div className="hidden md:block h-12 w-px bg-white/20"></div>

            <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
              {/* Flame representing hot tawa */}
              <div className="w-12 h-12 rounded-2xl bg-brand-orange/20 border border-brand-orange/30 flex items-center justify-center text-brand-orange shrink-0">
                <Flame className="w-6 h-6 text-brand-orange fill-brand-orange font-bold text-center" />
              </div>
              <div>
                <h4 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight uppercase leading-none">
                  Desi Highway Dhaba Swaad
                </h4>
                <p className="text-brand-orange font-mono text-xs font-bold uppercase tracking-widest mt-1">
                  Real Tawa Roasting • Golden Ghee Toppings • Homestyle Spices
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section id="about" className="py-20 bg-brand-beige/30 border-y border-brand-orange/15 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Visual Column */}
            <div className="lg:col-span-5 relative order-2 lg:order-1">
              <div className="absolute -inset-2 bg-brand-orange/15 rounded-3xl transform -skew-y-3 z-0"></div>
              <div className="bg-white p-3 rounded-3xl shadow-lg border border-brand-orange/10 relative z-10">
                <img 
                  src={STOREFRONT_IMAGE} 
                  alt="Just Parantha roadside dhaba entrance sign pure veg north indian dhaba in hyderabad" 
                  referrerPolicy="no-referrer"
                  className="rounded-2xl w-full h-[320px] sm:h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-orange text-brand-cream p-4 rounded-xl shadow-lg max-w-[210px] hidden md:block z-20">
                <p className="font-display font-bold text-sm flex items-center gap-1.5">
                  <Heart className="w-4 h-4 fill-brand-cream/20 text-brand-cream" />
                  Comfort Food
                </p>
                <p className="text-xs text-brand-cream/80 mt-1">Stuffed thick tawa roasted paranthas inspired by highway dhabas of Punjab.</p>
              </div>
            </div>

            {/* Paragraph Column */}
            <div className="lg:col-span-7 flex flex-col items-start text-left order-1 lg:order-2">
              <span className="text-brand-orange font-extrabold text-sm sm:text-base uppercase tracking-widest font-mono mb-2">Our Humble Journey</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-brown tracking-tight leading-tight mb-6">
                About Just Parantha
              </h2>
              
              <div className="space-y-4 text-base text-brand-charcoal/90 leading-relaxed font-sans">
                <p className="font-semibold text-lg text-brand-orange">
                  "Freshly Made Paranthas, Just Like Home."
                </p>
                <p>
                  Just Parantha is a cozy, local roadside eatery located in Road No. 12, Banjara Hills. Known across Hyderabad for serving authentic, freshly prepared stuffed paranthas and steaming hot North Indian dishes.
                </p>
                <p>
                  Our goal is simple: to capture the unpretentious magic of highway Punjabi dhabas and make it accessible to city comfort-lovers. We load our paranthas with pure fillings, whether it is rich mashed potatoes, fresh paneer, fragrant Amritsari spiced gobhi, or melted gooey cheese, roasted with high precision on large cast-iron griddles. 
                </p>
                <p>
                  With warm homestyle flavors, highly affordable pricing, and a genuinely welcoming, casual atmosphere, it has become a favorite go-to destination for college students, office executives, and families alike looking for true comfort food.
                </p>
              </div>

              {/* Fast stats row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-6 border-t border-brand-orange/20 w-full">
                <div className="bg-white p-3 rounded-xl border border-brand-orange/10">
                  <span className="block font-display font-bold text-lg text-brand-brown">7:00 AM</span>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider font-mono">Breakfast to Late Night</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-brand-orange/10">
                  <span className="block font-display font-bold text-lg text-brand-brown">100% Ghee</span>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider font-mono">Clean Fats Quality</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-brand-orange/10">
                  <span className="block font-display font-bold text-lg text-brand-brown">Fresh Curd</span>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider font-mono">Set Fresh Daily</span>
                </div>
                <div className="bg-white p-3 rounded-xl border border-brand-orange/10">
                  <span className="block font-display font-bold text-lg text-brand-brown">Banjara Hills</span>
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider font-mono">Convenient roadside</span>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 3. SIGNATURE DISHES MENU */}
      <section id="menu" className="py-20 bg-brand-cream scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 bg-green-500/10 text-green-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-green-500/20 shadow-sm animate-pulse-slow">
              <span className="inline-flex items-center justify-center w-4 h-4 border border-green-600 rounded-sm p-0.5 bg-white shrink-0">
                <span className="w-2 h-2 bg-green-600 rounded-full"></span>
              </span>
              100% Pure Vegetarian Dhaba Menu
            </div>
            
            <h2 className="font-display font-black text-3xl sm:text-5xl text-brand-brown tracking-tight leading-tight">
              Our Authentic Punjabi Menu
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed font-sans text-sm sm:text-base">
              Freshly hand-rolled paranthas and slow-simmered rich dhaba curries prepared live on order with high-quality spices, traditional wooden churns and dollops of fresh butter.
            </p>

            {/* Category selection bar */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-10">
              {[
                { id: 'all', label: 'All Items' },
                { id: 'parantha', label: 'Stuffed Paranthas' },
                { id: 'curry', label: 'Dhaba Curries' },
                { id: 'beverage', label: 'Beverages' }
              ].map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id as any)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-display font-medium transition-all ${
                    activeCategory === category.id 
                      ? 'bg-brand-orange text-brand-cream shadow-md shadow-brand-orange/20 font-bold' 
                      : 'bg-brand-beige/40 text-brand-brown/85 hover:bg-brand-beige'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dishes Card Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish) => (
                <motion.div
                  layout
                  key={dish.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl overflow-hidden border border-brand-orange/10 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col group"
                >
                  {/* Image wrapper */}
                  <div className="relative h-56 sm:h-64 w-full bg-brand-beige/20 overflow-hidden">
                    <img 
                      src={dish.image} 
                      alt={dish.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                    />

                    {/* Spicy indicator */}
                    {dish.spicyLevel && (
                      <div className="absolute top-4 left-4 bg-brand-brown/95 text-brand-cream px-2.5 py-1.5 rounded-xl text-[10px] font-bold tracking-wider font-mono flex items-center gap-1.5 shadow-md border border-brand-orange/25">
                        <Flame className="w-3.5 h-3.5 text-brand-orange fill-brand-orange" />
                        <span>{dish.spicyLevel === 1 ? 'Mild' : dish.spicyLevel === 2 ? 'Medium' : 'Hot'}</span>
                      </div>
                    )}

                    {/* Popular badge */}
                    {dish.popular && (
                      <div className="absolute top-4 right-4 bg-brand-orange text-brand-cream px-3 py-1.5 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-md flex items-center gap-1 border border-white/20">
                        <Sparkles className="w-3.5 h-3.5 text-brand-cream fill-brand-cream/20" />
                        Popular Choice
                      </div>
                    )}

                    {/* Ghee-brush banner */}
                    <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-white">
                      <span className="text-xs uppercase font-mono text-brand-orange font-bold tracking-widest">Homestyle Dhaba Recipe</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 flex flex-col flex-grow text-left">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex flex-col gap-0.5 flex-grow">
                        <div className="flex items-center gap-1.5">
                          <span className="inline-flex items-center justify-center w-4 h-4 border border-green-600 rounded-sm p-0.5 bg-white shrink-0" title="100% Pure Vegetarian">
                            <span className="w-2.5 h-2.5 bg-green-600 rounded-full animate-pulse"></span>
                          </span>
                          <h3 className="font-display font-extrabold text-lg sm:text-xl text-brand-brown group-hover:text-brand-orange transition-colors">
                            {dish.name}
                          </h3>
                        </div>
                        <span className="text-[10px] text-green-700 font-extrabold tracking-wider uppercase font-mono">100% Pure Veg • Tawa Cooked</span>
                      </div>
                      <div className="font-display font-black text-lg sm:text-xl text-brand-orange whitespace-nowrap bg-brand-orange/5 px-2.5 py-1 rounded-lg">
                        ₹{dish.price}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 mb-6 leading-relaxed flex-grow">
                      {dish.description}
                    </p>

                    {/* Card Footer tags */}
                    <div className="flex items-center justify-between border-t border-brand-orange/10 pt-4 mt-auto">
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-gray-500">
                        Category: <span className="text-brand-brown">{dish.category}</span>
                      </span>
                      <a 
                        href="#contact" 
                        className="text-xs font-bold text-brand-orange flex items-center gap-1 hover:underline hover:text-brand-brown transition-colors"
                      >
                        Inquire Details <ChevronRight className="w-3.5 h-3.5" id={`inquire-dishes-${dish.id}`} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Special Custom Combo Notice banner */}
          <div className="mt-16 bg-brand-brown rounded-3xl p-8 text-brand-cream relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl border border-brand-orange/20">
            <div className="absolute -right-10 -bottom-10 w-44 h-44 bg-brand-orange/10 rounded-full blur-2xl"></div>
            
            <div className="text-left relative z-10 max-w-xl">
              <div className="inline-flex items-center gap-1.5 bg-brand-orange/20 text-brand-orange border border-brand-orange/30 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wide mb-3">
                <Sparkles className="w-3.5 h-3.5 text-brand-orange fill-brand-orange/10" />
                Budget Dhaba Combos Available
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl mb-2">
                Order our Signature Combo Plates
              </h3>
              <p className="text-sm text-brand-cream/80 leading-relaxed">
                Enjoy 1 full Heavy Stuffed Parantha + double butter dollop + thick dahi (curd) bowl + freshly caught spicy pickle + special mint green chutney for a complete Punjabi feast.
              </p>
            </div>

            <div className="flex items-center gap-4 relative z-10 w-full md:w-auto">
              <a 
                href="tel:8284085067" 
                className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-brand-orange text-center font-display font-bold hover:bg-brand-orange/95 shadow-md shadow-brand-orange/20 transition-all text-sm whitespace-nowrap"
              >
                Call to Check Combos
              </a>
              <a 
                href="#location" 
                className="w-full md:w-auto px-6 py-3.5 bg-brand-beige text-brand-brown text-center font-display font-bold hover:bg-brand-cream rounded-xl transition-all text-sm whitespace-nowrap"
              >
                Find Us Location
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 4. WHY PEOPLE LOVE US SECTION */}
      <section id="why-love-us" className="py-20 bg-brand-beige/25 border-y border-brand-orange/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-brand-orange font-bold text-xs uppercase tracking-widest font-mono mb-2 block">Our Core Pillars</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-brown tracking-tight">
              Why People Love Just Parantha
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed font-sans text-xs sm:text-base">
              We stick strictly to authentic cooking principles to deliver a simple, delightful dining experience. No compromise on taste or cleanliness.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {VALUE_PROPS.map((prop) => (
              <div 
                key={prop.id}
                className="bg-white rounded-2xl p-6 text-left border border-brand-orange/10 shadow-sm hover:shadow-md transition-shadow flex items-start gap-4 group"
              >
                <div className="bg-brand-orange/10 p-3 rounded-xl flex-shrink-0 group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
                  {getIcon(prop.iconName)}
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-brand-brown mb-2">
                    {prop.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed font-sans">
                    {prop.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Spotlight Dhaba & Veg Assurance Badge Banner */}
          <div className="mt-16 bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-6 sm:p-10 border-2 border-green-600/20 shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center gap-8 justify-between">
            {/* Soft decorative wheat or leaves background */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-green-500/5 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-start gap-5 text-left flex-1">
              <div className="hidden sm:inline-flex items-center justify-center w-16 h-16 border-4 border-green-600 rounded-xl p-2 bg-white shrink-0 shadow-md">
                <div className="w-10 h-10 bg-green-600 rounded-full animate-heartbeat"></div>
              </div>
              <div className="flex-1">
                <div className="inline-flex items-center gap-1.5 bg-green-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3 shadow-sm shadow-green-600/20">
                  Strictly 100% Pure Vegetarian Assurance
                </div>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-green-950 tracking-tight leading-tight">
                  No Eggs, No Meat, Absolute Purity
                </h3>
                <p className="text-sm text-green-800/90 mt-2 leading-relaxed">
                  Unlike conventional roadside stalls that cook cross-contaminated egg items, <strong className="text-green-950 font-extrabold">Just Parantha has a certified 100% Pure Vegetarian kitchen.</strong> Our signature Punjabi dishes are curated with extreme care using daily fresh dairy paneer, stone-ground whole wheat, and high-quality cooking ghee on clean individual tawas.
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-green-600/15 shadow-sm max-w-[280px] w-full text-center shrink-0 flex flex-col gap-3">
              <span className="text-[11px] font-mono font-bold text-green-700 tracking-wider uppercase block bg-green-100 py-1 rounded-md">
                Dhaba Authenticity Guarantee
              </span>
              <p className="text-xs text-gray-600 font-medium">
                Piping hot paranthas cooked in the traditional roadside dhaba manner, generously loaded with fresh stuffings and crisp-fried with ghee directly in front of you.
              </p>
              <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-brand-orange mt-1">
                <Flame className="w-4 h-4 fill-brand-orange" />
                <span>Made Fresh Live on Tawa</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. RESTAURANT GALLERY */}
      <section id="gallery" className="py-20 bg-brand-cream scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-brand-orange font-bold text-xs uppercase tracking-widest font-mono mb-2 block">Our Visual Identity</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-brown tracking-tight">
              Glimpses of Just Parantha
            </h2>
            <p className="text-gray-600 mt-4 leading-relaxed font-sans text-xs sm:text-base">
              Browse through our freshly-rolled tawa paranthas, slow-bubbling curry, and welcoming, casual dhabastyle restaurant in Banjara Hills.
            </p>

            {/* Gallery Category Tabs */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {[
                { id: 'all', label: 'All Photos' },
                { id: 'food', label: 'Food & Preparations' },
                { id: 'ambience', label: 'Our Interior & Storefront' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveGalleryType(tab.id as any)}
                  className={`px-4 py-2 rounded-lg text-xs font-display font-medium transition-all ${
                    activeGalleryType === tab.id 
                      ? 'bg-brand-brown text-brand-cream font-bold' 
                      : 'bg-brand-beige/40 text-brand-brown hover:bg-brand-beige'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Responsive Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedGalleryImg(item.image)}
                  className="bg-white rounded-2xl overflow-hidden border border-brand-orange/10 shadow-sm hover:shadow-lg transition-shadow duration-300 relative group cursor-pointer aspect-4/3"
                >
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-brand-brown/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                    <span className="text-[10px] uppercase tracking-wider font-mono text-brand-orange font-bold mb-1">
                      {item.category}
                    </span>
                    <h4 className="font-display font-bold text-sm text-brand-cream">
                      {item.title}
                    </h4>
                    <span className="text-[10px] text-brand-cream/60 mt-2 font-mono underline flex items-center gap-1">
                      🔍 Touch to Enlarge
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {selectedGalleryImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGalleryImg(null)}
            className="fixed inset-0 z-50 bg-brand-brown/95 backdrop-blur-sm p-4 flex flex-col items-center justify-center cursor-zoom-out"
          >
            <div className="relative max-w-4xl w-full max-h-[80vh] flex items-center justify-center">
              <button 
                onClick={() => setSelectedGalleryImg(null)}
                className="absolute -top-12 right-0 p-2 text-white hover:text-brand-orange transition-colors"
                aria-label="Close lightbox"
              >
                <X className="w-8 h-8" id="lightbox-close" />
              </button>
              <img 
                src={selectedGalleryImg} 
                alt="Enlarged Restaurant Preview" 
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border-2 border-brand-orange/30"
              />
            </div>
            <p className="text-white/60 text-xs mt-4 font-mono select-none">Click anywhere outside to close window</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. CUSTOMER REVIEWS */}
      <section id="reviews" className="py-20 bg-brand-beige/20 border-y border-brand-orange/10 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="text-left max-w-xl">
              <span className="text-brand-orange font-bold text-xs uppercase tracking-widest font-mono mb-2 block">Our Proud Testimonials</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-brown tracking-tight">
                Authentic Customer Reviews
              </h2>
              <p className="text-gray-600 mt-4 leading-relaxed font-sans text-xs sm:text-base">
                Read what food lovers across Banjara Hills say about our stuffed paranthas and our warm, speedy dhaba experience.
              </p>
            </div>

            {/* CTA to write review */}
            <button
              onClick={() => setShowReviewForm(!showReviewForm)}
              className="px-5 py-3 rounded-xl bg-brand-orange hover:bg-brand-orange/90 text-brand-cream font-display font-extrabold text-sm transition-all shadow-md shadow-brand-orange/20 self-start md:self-end whitespace-nowrap flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-brand-cream" />
              {showReviewForm ? 'Close Form' : 'Write a Review'}
            </button>
          </div>

          {/* Collapsible Write a Review Form block */}
          <AnimatePresence>
            {showReviewForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-brand-orange/15 shadow-sm mb-12 text-left"
              >
                <h3 className="font-display font-extrabold text-lg sm:text-xl text-brand-brown mb-4">
                  Share Your Dining Experience
                </h3>
                
                {reviewSubmitted ? (
                  <div className="bg-green-50 rounded-2xl p-6 border border-green-200 flex items-center gap-4 text-green-800">
                    <CheckCircle2 className="w-8 h-8 text-green-600 flex-shrink-0" id="review-success" />
                    <div>
                      <p className="font-bold">Thank you for your valuable response!</p>
                      <p className="text-sm text-green-700 mt-1">Your review will be simulated locally and displayed instantly in our reviews gallery below.</p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleReviewSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2"> Your Name *</label>
                        <input 
                          type="text"
                          required
                          value={newReviewName}
                          onChange={(e) => setNewReviewName(e.target.value)}
                          placeholder="e.g. Nagarajan K."
                          className="w-full bg-brand-cream border border-brand-orange/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-orange text-brand-brown font-medium"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 flex items-center justify-between">
                          <span>Star Rating *</span>
                          <span className="text-brand-orange font-bold text-xs font-sans">{newReviewRating} / 5 Stars</span>
                        </label>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              type="button"
                              key={star}
                              onClick={() => setNewReviewRating(star)}
                              className="p-1 hover:scale-110 transition-transform text-white"
                            >
                              <Star 
                                className={`w-6 h-6 stroke-2 ${
                                  star <= newReviewRating 
                                    ? 'fill-brand-orange text-brand-orange' 
                                    : 'fill-transparent text-gray-300'
                                }`}
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Your Honest Thoughts *</label>
                      <textarea
                        required
                        rows={3}
                        value={newReviewText}
                        onChange={(e) => setNewReviewText(e.target.value)}
                        placeholder="Detail your favorite parantha flavor, the spice kick, size, butter dollop, or the friendly service..."
                        className="w-full bg-brand-cream border border-brand-orange/20 rounded-xl p-4 text-sm focus:outline-none focus:border-brand-orange text-brand-brown leading-relaxed font-sans"
                      ></textarea>
                    </div>

                    <div className="flex justify-start">
                      <button 
                        type="submit"
                        className="px-6 py-3 bg-brand-brown text-white font-display font-semibold rounded-xl hover:bg-brand-brown/95 transition-all text-sm flex items-center gap-2 shadow-md shadow-brand-brown/20"
                      >
                        <Send className="w-4 h-4" id="review-send-icon" />
                        Publish Local Review
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Reviews list grid display */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allReviews.map((rev) => (
              <div 
                key={rev.id}
                className="bg-white rounded-3xl p-6 sm:p-8 text-left border border-brand-orange/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
              >
                {/* Verified tag */}
                {rev.verified && (
                  <span className="absolute top-6 right-6 bg-green-500/15 text-green-700 text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider font-mono flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-600" id={`ver-${rev.id}`} /> Verified Customer
                  </span>
                )}

                <div>
                  {/* Star Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-4 h-4 stroke-2 ${
                          i < rev.rating 
                            ? 'fill-brand-orange text-brand-orange' 
                            : 'fill-transparent text-gray-200'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Body Text */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans italic">
                    "{rev.text}"
                  </p>
                </div>

                {/* Profile info row */}
                <div className="flex items-center gap-3.5 border-t border-brand-orange/10 pt-4 mt-6">
                  <div className="w-10 h-10 rounded-full bg-brand-orange text-brand-cream font-display font-bold text-sm flex items-center justify-center shrink-0 uppercase">
                    {rev.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display font-bold text-xs sm:text-sm text-brand-brown leading-tight">{rev.name}</span>
                    <span className="text-[10px] sm:text-xs text-gray-400 font-mono mt-0.5">{rev.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. TIMINGS & ADDRESS SECTION */}
      <section id="location" className="py-20 bg-brand-cream scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Timing Details column */}
            <div className="lg:col-span-5 flex flex-col justify-between text-left">
              <div>
                <span className="text-brand-orange font-bold text-xs uppercase tracking-widest font-mono mb-2 block">Locate Us</span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-brown tracking-tight leading-tight mb-4">
                  Restaurant Timings &amp; Address
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                  We are conveniently situated by the roadside on Road No. 12 in Banjara Hills, Hyderabad. Come over for a warm, comforting Punjabi breakfast, quick lunch break, or late-night hot griddle dinner.
                </p>

                {/* Timings card */}
                <div className="bg-brand-beige/35 rounded-3xl p-6 sm:p-8 border border-brand-orange/15 shadow-sm mb-6 relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-24 h-24 bg-brand-orange/5 rounded-full blur-xl"></div>
                  
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="w-6 h-6 text-brand-orange" id="location-clock" />
                    <span className="font-display font-black text-lg text-brand-brown uppercase tracking-wider">Business Hours</span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm py-1 border-b border-brand-orange/10">
                      <span className="font-medium text-brand-brown">Monday</span>
                      <span className="font-bold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1 border-b border-brand-orange/10">
                      <span className="font-medium text-brand-brown">Tuesday</span>
                      <span className="font-bold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1 border-b border-brand-orange/10">
                      <span className="font-medium text-brand-brown">Wednesday</span>
                      <span className="font-bold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1 border-b border-brand-orange/10">
                      <span className="font-medium text-brand-brown">Thursday</span>
                      <span className="font-bold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1 border-b border-brand-orange/10">
                      <span className="font-medium text-brand-brown">Friday</span>
                      <span className="font-bold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1 border-b border-brand-orange/10">
                      <span className="font-medium text-brand-brown">Saturday</span>
                      <span className="font-bold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                    <div className="flex items-center justify-between text-sm py-1">
                      <span className="font-bold text-brand-brown flex items-center gap-1">
                        Sunday <span className="text-[10px] uppercase font-bold tracking-wider font-mono text-brand-orange bg-brand-orange/10 px-1.5 py-0.5 rounded-md">Peak</span>
                      </span>
                      <span className="font-extrabold text-brand-orange font-mono">07:00 AM – 11:00 PM</span>
                    </div>
                  </div>
                </div>

                {/* Address block details */}
                <div className="flex items-start gap-4 mb-8 bg-white p-4 rounded-2xl border border-brand-orange/10 shadow-sm">
                  <div className="bg-brand-orange/15 p-2 rounded-xl text-brand-orange flex-shrink-0">
                    <MapPin className="w-5 h-5" id="address-block-pin" />
                  </div>
                  <div className="text-xs sm:text-sm">
                    <p className="font-display font-extrabold text-brand-brown text-sm">JUST PARANTHA RESTAURANT</p>
                    <p className="text-gray-500 leading-relaxed mt-1">
                      Banjara Gardens Apartment, 8-2-677/A1,<br />
                      Road No. 12, Sri Ram Nagar Colony,<br />
                      Banjara Hills, Hyderabad, Telangana 500028
                    </p>
                  </div>
                </div>
              </div>

              {/* Action out-clicks */}
              <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                <a 
                  href="https://maps.google.com/?q=Just+Parantha+Road+No+12+Banjara+Hills+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-4 rounded-xl bg-brand-orange hover:bg-brand-orange/95 text-brand-cream font-display font-extrabold text-center hover:scale-[1.01] transition-transform text-sm shadow-md shadow-brand-orange/20 flex items-center justify-center gap-2"
                >
                  🗺️ Google Maps Navigation
                </a>
                <a 
                  href="tel:8284085067"
                  className="px-5 py-4 rounded-xl bg-brand-brown text-white font-display font-bold text-center hover:bg-brand-brown/95 transition-colors text-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-brand-orange animate-bounce" id="tel-location" />
                  Call 82840 85067
                </a>
              </div>
            </div>

            {/* Right Interactive Embedded Google Maps Iframe */}
            <div className="lg:col-span-7 bg-white p-2 rounded-3xl border border-brand-orange/15 shadow-sm min-h-[400px] h-full overflow-hidden flex flex-col justify-between">
              <div className="w-full flex-grow rounded-2xl overflow-hidden relative">
                <iframe 
                  title="Just Parantha Banjara Hills Location Map"
                  src="https://maps.google.com/maps?q=Just%20Parantha%20Banjara%20Gardens%20Road%20No.%2012%20Banjara%20Hills%20Hyderabad&t=&z=16&ie=UTF8&iwloc=&output=embed" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, minHeight: '380px' }} 
                  allowFullScreen 
                  loading="lazy" 
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. CONTACT & INQUIRY FORM */}
      <section id="contact" className="py-20 bg-brand-beige/25 border-t border-brand-orange/15 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 text-left items-stretch">
            
            {/* Left description block */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <span className="text-brand-orange font-bold text-xs uppercase tracking-widest font-mono mb-2 block">Get in Touch</span>
                <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-brand-brown tracking-tight leading-tight mb-4">
                  Send Us an Inquiry
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-8">
                  Do you have questions about bulk office pack bookings, daily home tiffin setup, or specific dietary restrictions (onion-free, garlic-free, high-paneer)? Write to us and we will resolve it promptly!
                </p>

                {/* Official Contact direct details */}
                <div className="space-y-4">
                  <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-brand-orange/10 shadow-sm">
                    <div className="bg-brand-orange/15 p-2.5 rounded-xl text-brand-orange">
                      <Phone className="w-5 h-5" id="direct-call" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-gray-400">Direct Hotline</span>
                      <p className="font-display font-black text-brand-brown text-base mt-0.5">82840 85067</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-brand-orange/10 shadow-sm">
                    <div className="bg-brand-orange/15 p-2.5 rounded-xl text-brand-orange">
                      <Users className="w-5 h-5" id="direct-manager" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-gray-400">Primary Contact Person</span>
                      <p className="font-display font-black text-brand-brown text-base mt-0.5">Manager, Just Parantha</p>
                    </div>
                  </div>

                  <div className="bg-brand-orange/5 rounded-2xl p-4 border border-brand-orange/15 text-xs text-brand-brown leading-relaxed flex items-center gap-3">
                    <span>💡</span>
                    <span>Note: We do not serve online home ordering through this portal. Please visit our Road No. 12 Banjara Hills roadside shop to enjoy crispy tawa paranthas.</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Interactive Form Container */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-brand-orange/15 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="font-display font-extrabold text-xl text-brand-brown mb-6">
                  Online Inquiry Desk
                </h3>

                {formSubmitted ? (
                  <div className="bg-brand-orange/5 p-6 rounded-2xl border border-brand-orange/20 text-brand-brown">
                    <div className="flex items-center gap-3 mb-4 text-brand-orange">
                      <CheckCircle2 className="w-8 h-8 font-black" id="inquiry-form-success" />
                      <span className="font-display font-extrabold text-lg">Inquiry Sent Successfully!</span>
                    </div>
                    <p className="text-sm leading-relaxed mb-6">
                      Thank you for contacting Just Parantha! Since our website is informational, we stored your inquiry locally in your browser memory for representation. You can also directly get in touch with us at <a href="tel:8284085067" className="font-bold underline text-brand-orange">82840 85067</a>.
                    </p>

                    {/* Local state history indicator */}
                    <div className="bg-white rounded-xl p-4 border border-brand-orange/10 text-left">
                      <span className="text-[10px] uppercase font-mono text-gray-400 font-bold block mb-2">Submitted Inquiry Preview:</span>
                      {submittedInquiries.length > 0 && (
                        <div className="text-xs text-gray-600 space-y-1">
                          <p><strong>Name:</strong> {submittedInquiries[0].name}</p>
                          <p><strong>Phone:</strong> {submittedInquiries[0].phone}</p>
                          <p><strong>Your Message:</strong> "{submittedInquiries[0].message}"</p>
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="mt-6 px-4 py-2 bg-brand-brown text-white font-display font-semibold transition-all text-xs rounded-lg hover:bg-brand-orange"
                    >
                      ← Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleInquirySubmit} className="space-y-6">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Full Name *</label>
                      <input 
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full bg-brand-cream border border-brand-orange/20 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-orange text-brand-brown font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Phone Number *</label>
                      <input 
                        type="tel"
                        required
                        value={inquiryPhone}
                        onChange={(e) => setInquiryPhone(e.target.value)}
                        placeholder="Enter your mobile number"
                        className="w-full bg-brand-cream border border-brand-orange/20 rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-brand-orange text-brand-brown font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">Your Inquiry Message *</label>
                      <textarea
                        required
                        rows={4}
                        value={inquiryMessage}
                        onChange={(e) => setInquiryMessage(e.target.value)}
                        placeholder="Ask about table bookings, specific menu items (gluten free, spicy level), party orders..."
                        className="w-full bg-brand-cream border border-brand-orange/20 rounded-xl p-4 text-sm focus:outline-none focus:border-brand-orange text-brand-brown leading-relaxed font-sans"
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 bg-brand-orange hover:bg-brand-orange/95 text-brand-cream rounded-xl font-display font-extrabold text-sm transition-all shadow-md shadow-brand-orange/20 flex items-center justify-center gap-2 uppercase tracking-wide"
                    >
                      <Send className="w-4 h-4" id="inquiry-send-btn" />
                      Send Inquiry Message
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Local Business JSON-LD Schema Integration */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          "name": "Just Parantha",
          "image": "https://picsum.photos/seed/parantha/1200/630",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Banjara Gardens Apartment, 8-2-677/A1, Road No. 12, Sri Ram Nagar Colony, Banjara Hills",
            "addressLocality": "Hyderabad",
            "addressRegion": "Telangana",
            "postalCode": "500028",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "17.4243642",
            "longitude": "78.4354228"
          },
          "telephone": "8284085067",
          "priceRange": "$",
          "servesCuisine": "Punjabi, North Indian, Vegetarian paranthas",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday",
                "Saturday",
                "Sunday"
              ],
              "opens": "07:00",
              "closes": "23:00"
            }
          ]
        })}
      </script>

      {/* 9. FOOTER */}
      <footer className="bg-brand-brown text-brand-cream/80 pt-16 pb-12 text-left relative overflow-hidden border-t-2 border-brand-orange">
        
        {/* Subtle orange glow */}
        <div className="absolute bottom-0 left-12 w-64 h-64 bg-brand-orange/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-white/10">
            
            {/* Column 1: Brand details */}
            <div className="md:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <div className="bg-brand-orange p-1.5 rounded-lg text-brand-cream shadow-md shadow-brand-orange/30">
                  <UtensilsCrossed className="w-5 h-5" id="footer-logo-icon" />
                </div>
                <span className="font-display font-extrabold text-xl tracking-tight text-white leading-none">
                  JUST <span className="text-brand-orange">PARANTHA</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-cream/70 leading-relaxed font-sans max-w-sm mt-2">
                Serving freshly-made Punjabi stuffed paranthas and signature North Indian comfort curries near Banjara Gardens right on Road No. 12. Pure Vegetarian. Prepared hot and tasty, just like home.
              </p>
              
              {/* Phone detail */}
              <p className="font-display font-bold text-sm text-brand-orange mt-2">
                ☎️ Directly Call Us: <span className="text-white hover:underline">82840 85067</span>
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div className="md:col-span-3 flex flex-col gap-4">
              <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider border-l-2 border-brand-orange pl-2.5">
                Quick Navigation
              </h4>
              <nav className="flex flex-col gap-2.5 text-xs sm:text-sm">
                <a href="#" className="hover:text-brand-orange transition-colors">Back to Top</a>
                <a href="#about" className="hover:text-brand-orange transition-colors">Our Story</a>
                <a href="#menu" className="hover:text-brand-orange transition-colors">Signature Menu</a>
                <a href="#why-love-us" className="hover:text-brand-orange transition-colors">Why People Love Us</a>
                <a href="#gallery" className="hover:text-brand-orange transition-colors">Photo Gallery</a>
                <a href="#reviews" className="hover:text-brand-orange transition-colors">Customer Reviews</a>
                <a href="#location" className="hover:text-brand-orange transition-colors">Map &amp; Timings</a>
              </nav>
            </div>

            {/* Column 3: Address display */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <h4 className="font-display font-bold text-sm text-white uppercase tracking-wider border-l-2 border-brand-orange pl-2.5">
                Physical Address
              </h4>
              <p className="text-xs sm:text-sm text-brand-cream/75 leading-relaxed">
                Just Parantha Roadside Dhaba<br />
                Banjara Gardens Apartment, 8-2-677/A1,<br />
                Road No. 12, Sri Ram Nagar Colony, Banjara Hills,<br />
                Hyderabad, Telangana 500028
              </p>

              {/* Direct Maps Quick Link clickout */}
              <a 
                href="https://maps.google.com/?q=Just+Parantha+Road+No+12+Banjara+Hills+Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-orange font-bold text-xs hover:underline mt-1 inline-flex items-center gap-1"
              >
                🗺️ Click to Navigate in Maps App →
              </a>
            </div>

          </div>

          {/* Socials & copy row */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-brand-cream/55 font-mono">
            <p>
              &copy; {new Date().getFullYear()} Just Parantha. All rights reserved. Pure vegetarian roadside dhaba, Banjara Hills.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-brand-orange font-bold uppercase tracking-widest text-[9px] bg-brand-orange/10 px-2 py-0.5 rounded-md border border-brand-orange/20">
                Informational landing page
              </span>
              <span>Made with love for Parantha fans</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 10. WHATSAPP FLOATING BUTTON */}
      <a 
        href="https://wa.me/918284085067?text=Hi%20Just%20Parantha,%20I%20saw%20your%20website%20and%20want%20to%20visit%20your%20shop%20nearby%20Banjara%20Hills!" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-green-500 text-white p-3.5 rounded-full shadow-2xl hover:scale-110 active:scale-95 duration-200 cursor-pointer flex items-center justify-center border-2 border-white hover:bg-green-600 group"
        aria-label="Contact us on WhatsApp"
      >
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-display font-extrabold text-xs whitespace-nowrap px-0 group-hover:px-2 group-hover:block hidden uppercase tracking-wider">
          Chat on WhatsApp
        </span>
        {/* WhatsApp Icon */}
        <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white">
          <path d="M12.012 2c-5.506 0-9.988 4.479-9.988 9.984 0 1.761.459 3.475 1.332 4.992l-1.356 4.961c-.131.48.339.923.812.775l4.896-1.53c1.472.8 3.125 1.218 4.8 1.218 5.503 0 9.985-4.479 9.985-9.984-.002-5.505-4.482-9.984-9.985-9.984zm5.137 13.914c-.21.587-1.048 1.097-1.439 1.157-.384.06-.88.113-2.583-.585-2.176-.893-3.541-3.081-3.649-3.23-.109-.148-.888-1.176-.888-2.244s.562-1.594.761-1.802c.2-.208.435-.26.58-.261l.417.005c.134.004.302-.05.474.364.172.417.593 1.442.645 1.546.052.104.086.226.017.365-.069.139-.104.226-.208.347-.104.121-.219.27-.313.364s-.208.204-.087.412c.121.208.539.886 1.153 1.432.793.705 1.458.924 1.666 1.028.208.104.329.087.451-.052.121-.139.521-.607.66-.815s.278-.173.469-.104c.191.069 1.215.572 1.424.676.208.104.347.156.399.243.052.087.052.503-.158 1.09z" />
        </svg>
      </a>

      {/* 11. MOBILE BOTTOM STICKY CALL ACTION bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 bg-brand-brown border-t border-brand-orange/30 p-2 z-40 grid grid-cols-2 gap-2 shadow-inner">
        <a 
          href="tel:8284085067"
          className="bg-brand-orange text-brand-cream text-center font-display font-extrabold text-xs py-3 rounded-xl uppercase tracking-wider flex items-center justify-center gap-1"
        >
          <Phone className="w-3.5 h-3.5 text-white animate-pulse" id="bottom-bar-tel" />
          Call Owner
        </a>
        <a 
          href="#location"
          className="bg-brand-cream text-brand-brown text-center font-display font-extrabold text-xs py-3 rounded-xl uppercase tracking-wider flex items-center justify-center gap-2"
        >
          <MapPin className="w-3.5 h-3.5 text-brand-brown" />
          Find Road 12
        </a>
      </div>

    </div>
  );
}
