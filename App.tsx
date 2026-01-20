
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Twitter, 
  Star,
  CheckCircle2,
  Menu,
  X,
  Stethoscope, 
  Sparkles, 
  Smile, 
  ShieldCheck, 
  Baby, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { 
  SERVICES, 
  DOCTORS, 
  PRICING, 
  TESTIMONIALS, 
  TRUST_SIGNALS 
} from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const sections = ['home', 'services', 'about', 'team', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= 0 && rect.top <= 200) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope': return <Stethoscope className="w-8 h-8" />;
      case 'Sparkles': return <Sparkles className="w-8 h-8" />;
      case 'Smile': return <Smile className="w-8 h-8" />;
      case 'ShieldCheck': return <ShieldCheck className="w-8 h-8" />;
      case 'Baby': return <Baby className="w-8 h-8" />;
      case 'Activity': return <Activity className="w-8 h-8" />;
      default: return <Stethoscope className="w-8 h-8" />;
    }
  };

  const NavLink: React.FC<{ to: string; label: string }> = ({ to, label }) => (
    <a 
      href={`#${to}`}
      className={`text-sm font-medium transition-colors hover:text-blue-600 ${
        activeSection === to ? 'text-blue-600' : 'text-slate-600'
      }`}
    >
      {label}
    </a>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Banner */}
      <div className="bg-blue-900 text-white py-2 px-4 text-xs sm:text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><Phone size={14} /> +1 (555) 000-DENT</span>
            <span className="flex items-center gap-1"><MapPin size={14} /> 123 Dental Plaza, Medical District</span>
          </div>
          <div className="flex gap-4">
            <span>Mon-Sat: 9:00 AM - 7:00 PM</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              C
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-blue-900 leading-none">CIT Dental</h1>
              <span className="text-[10px] uppercase tracking-widest font-semibold text-teal-600">Care Center</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <NavLink to="home" label="Home" />
            <NavLink to="services" label="Services" />
            <NavLink to="about" label="About" />
            <NavLink to="team" label="Team" />
            <NavLink to="contact" label="Contact" />
            <a 
              href="#book"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg shadow-blue-200"
            >
              Book Appointment
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100 p-4 space-y-4 animate-in slide-in-from-top-2">
            <a href="#home" className="block py-2 text-slate-700 font-medium" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#services" className="block py-2 text-slate-700 font-medium" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#about" className="block py-2 text-slate-700 font-medium" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#team" className="block py-2 text-slate-700 font-medium" onClick={() => setIsMenuOpen(false)}>Our Doctors</a>
            <a href="#book" className="block bg-blue-600 text-white text-center py-3 rounded-xl font-semibold" onClick={() => setIsMenuOpen(false)}>Book Appointment</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header id="home" className="relative pt-10 pb-20 lg:pt-20 lg:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -z-10 rounded-l-[100px] hidden lg:block" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-700">
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              Trusted by 5000+ Happy Patients
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight">
              Complete Dental Care for <span className="text-blue-600">Confident</span>, Healthy Smiles
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              Experience advanced, pain-free dental treatments tailored to your unique needs. Our team of experts uses world-class technology to ensure your comfort and care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#book" className="bg-blue-600 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-200">
                Book Appointment <ArrowRight size={20} />
              </a>
              <a href="tel:+15550003368" className="bg-white border-2 border-blue-100 text-blue-900 px-8 py-4 rounded-full text-lg font-bold hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
                <Phone size={20} className="text-blue-600" /> +1 (555) 000-DENT
              </a>
            </div>
          </div>
          <div className="relative animate-in fade-in zoom-in duration-1000 delay-200">
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-teal-100/40 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl -z-10" />
            <img 
              src="https://picsum.photos/seed/dental-hero/800/600" 
              alt="Modern Clinic" 
              className="rounded-[40px] shadow-2xl object-cover w-full aspect-[4/3]"
            />
            {/* Trust badge */}
            <div className="absolute bottom-8 -left-6 sm:-left-12 bg-white p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-50">
              <div className="w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white">
                <ShieldCheck size={28} />
              </div>
              <div>
                <p className="font-bold text-slate-900">Clinical Excellence</p>
                <p className="text-sm text-slate-500">ISO 9001:2015 Certified</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Trust Signals */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {TRUST_SIGNALS.map((signal, idx) => (
              <div key={idx} className="flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="mb-4 p-3 bg-blue-50 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {signal.icon}
                </div>
                <h4 className="font-bold text-slate-900">{signal.title}</h4>
                <p className="text-sm text-slate-500">{signal.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Comprehensive Treatments</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">World-Class Dental Solutions</h2>
            <p className="text-slate-600">From preventive care to complex surgical rehabilitations, we provide a full spectrum of dental services under one roof.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                  {getServiceIcon(service.icon)}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6 flex-grow">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-500">
                      <CheckCircle2 size={16} className="text-teal-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>
                <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all">
                  Learn More <ChevronRight size={18} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 relative">
            <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-100 -translate-x-6 translate-y-6 rounded-[40px] -z-10" />
            <img 
              src="https://picsum.photos/seed/about/700/800" 
              alt="Our Facility" 
              className="rounded-[40px] shadow-2xl w-full"
            />
          </div>
          <div className="lg:w-1/2 space-y-8">
            <span className="text-teal-600 font-bold tracking-widest uppercase text-sm">About CIT Dental</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Clinical Excellence with a Human Touch
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              CIT Dental Care was established with a single vision: to deliver ethical, modern, and accessible dental care in a calm and comfortable environment. 
            </p>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-8 h-8 bg-blue-50 text-blue-600 rounded flex items-center justify-center text-sm">01</span>
                  Our Mission
                </h4>
                <p className="text-slate-500 text-sm">To enhance oral health and confidence through compassionate, high-quality dental services.</p>
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-slate-900 flex items-center gap-2">
                  <span className="w-8 h-8 bg-teal-50 text-teal-600 rounded flex items-center justify-center text-sm">02</span>
                  Our Vision
                </h4>
                <p className="text-slate-500 text-sm">To become the most trusted and patient-preferred dental care provider in the region.</p>
              </div>
            </div>
            <div className="p-8 bg-slate-50 rounded-3xl space-y-4">
              <p className="font-semibold italic text-slate-700">"Your journey to a healthier smile starts with a simple conversation. We're here to listen and care."</p>
              <div className="flex items-center gap-4">
                <img src="https://picsum.photos/seed/sig/50/50" alt="Founder" className="w-12 h-12 rounded-full ring-2 ring-white" />
                <div>
                  <p className="font-bold text-slate-900">Dr. Sarah Mitchell</p>
                  <p className="text-xs text-slate-500 uppercase tracking-widest font-bold">Principal Dentist & Founder</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">Meet the Experts</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Highly Skilled Professionals</h2>
            <p className="text-slate-600">Our doctors are not just clinicians; they are artists and caretakers dedicated to your oral wellness.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {DOCTORS.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border border-slate-100 flex flex-col sm:flex-row">
                <div className="sm:w-1/2">
                  <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                </div>
                <div className="sm:w-1/2 p-8 flex flex-col justify-center space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{doctor.name}</h3>
                    <p className="text-blue-600 font-medium text-sm">{doctor.role}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Specialization</p>
                    <p className="text-slate-700 text-sm">{doctor.specialty}</p>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed">{doctor.bio}</p>
                  <div className="flex gap-3">
                    <button className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Facebook size={18} /></button>
                    <button className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Twitter size={18} /></button>
                    <button className="p-2 bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Instagram size={18} /></button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3 space-y-6">
              <span className="text-teal-600 font-bold tracking-widest uppercase text-sm">Transparent Pricing</span>
              <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">Honest Care With No Hidden Costs</h2>
              <p className="text-slate-600">We believe dental health should be accessible. We offer competitive pricing, flexible payment plans, and accept major insurance providers.</p>
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-2xl">
                  <CheckCircle2 className="text-blue-600" />
                  <span className="font-semibold text-slate-700">Major Insurance Accepted</span>
                </div>
                <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-2xl">
                  <CheckCircle2 className="text-teal-600" />
                  <span className="font-semibold text-slate-700">Flexible Installments</span>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3 overflow-hidden rounded-3xl border border-slate-100 shadow-xl">
              <table className="w-full text-left">
                <thead className="bg-slate-50 border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Service Description</th>
                    <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider">Starting Price</th>
                    <th className="px-8 py-5 text-sm font-bold text-slate-900 uppercase tracking-wider hidden sm:table-cell">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {PRICING.map((plan, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 font-semibold text-slate-700">{plan.service}</td>
                      <td className="px-8 py-5 font-bold text-blue-600">{plan.price}</td>
                      <td className="px-8 py-5 text-sm text-slate-500 hidden sm:table-cell">{plan.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="p-8 bg-blue-900 text-white flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <h4 className="text-xl font-bold">Ready to start?</h4>
                  <p className="text-blue-200 text-sm">Consultation is free for first-time visitors.</p>
                </div>
                <button className="bg-white text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-50 transition-all shrink-0">
                  Get a Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-600/20 rounded-full blur-[120px]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">What Our Patients Say</h2>
            <div className="flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={20} fill="currentColor" className="text-yellow-400" />)}
            </div>
            <p className="mt-4 text-slate-400">4.9/5 Average Rating based on 2,500+ reviews</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((testi) => (
              <div key={testi.id} className="bg-white/5 backdrop-blur-lg p-10 rounded-[40px] border border-white/10 hover:border-white/20 transition-all">
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: testi.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-xl text-slate-200 leading-relaxed italic mb-8">"{testi.content}"</p>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-600/30 flex items-center justify-center font-bold text-blue-400">
                      {testi.author[0]}
                    </div>
                    <div>
                      <p className="font-bold">{testi.author}</p>
                      <p className="text-xs text-slate-500">{testi.date}</p>
                    </div>
                  </div>
                  <div className="px-3 py-1 bg-teal-500/10 text-teal-400 rounded-full text-[10px] font-bold uppercase tracking-wider">Verified Patient</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Booking Section */}
      <section id="contact" className="py-24 bg-white">
        <div id="book" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-[50px] overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            <div className="lg:w-2/5 bg-blue-600 p-12 lg:p-16 text-white space-y-12">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Contact Details</h2>
                <p className="text-blue-100 text-lg">We are here to assist you with any questions or appointment requests.</p>
              </div>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Call Us</h4>
                    <p className="text-blue-100">+1 (555) 000-DENT</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email Us</h4>
                    <p className="text-blue-100">care@citdental.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Visit Us</h4>
                    <p className="text-blue-100">123 Dental Plaza, Medical District,<br />Central City, State 54321</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Working Hours</h4>
                    <p className="text-blue-100">Mon - Sat: 9:00 AM - 7:00 PM<br />Sunday: Emergencies Only</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-3/5 p-12 lg:p-20 bg-white">
              <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Book Your Appointment</h2>
              <form className="space-y-6" onSubmit={(e) => {
                e.preventDefault();
                alert('Thank you! Your appointment request has been submitted. We will contact you shortly.');
              }}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Full Name</label>
                    <input type="text" required placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Phone Number</label>
                    <input type="tel" required placeholder="+1 (123) 456-7890" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Select Service</label>
                  <select required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none">
                    <option value="">Choose a treatment...</option>
                    {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                  </select>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Preferred Date</label>
                    <input type="date" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700">Preferred Time</label>
                    <select required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none">
                      <option value="">Select slot...</option>
                      <option>Morning (9 AM - 12 PM)</option>
                      <option>Afternoon (1 PM - 4 PM)</option>
                      <option>Evening (4 PM - 7 PM)</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Additional Notes (Optional)</label>
                  <textarea rows={3} placeholder="Tell us about any specific concerns..." className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none"></textarea>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3">
                  Confirm Booking <CheckCircle2 size={20} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
                  C
                </div>
                <div>
                  <h1 className="text-xl font-bold tracking-tight text-blue-900 leading-none">CIT Dental</h1>
                  <span className="text-[10px] uppercase tracking-widest font-semibold text-teal-600">Care Center</span>
                </div>
              </div>
              <p className="text-slate-500 leading-relaxed">
                Empowering individuals and families with world-class dental care. Your health and confidence are our top priority.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm"><Facebook size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm"><Instagram size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all shadow-sm"><Twitter size={18} /></a>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
              <ul className="space-y-4">
                <li><a href="#home" className="text-slate-500 hover:text-blue-600 transition-colors">Home</a></li>
                <li><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">Treatments</a></li>
                <li><a href="#about" className="text-slate-500 hover:text-blue-600 transition-colors">Our Story</a></li>
                <li><a href="#team" className="text-slate-500 hover:text-blue-600 transition-colors">The Doctors</a></li>
                <li><a href="#book" className="text-slate-500 hover:text-blue-600 transition-colors">Patient Portal</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Our Services</h4>
              <ul className="space-y-4">
                {SERVICES.slice(0, 5).map(s => (
                  <li key={s.id}><a href="#services" className="text-slate-500 hover:text-blue-600 transition-colors">{s.title}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
              <p className="text-slate-500 text-sm mb-4">Stay updated with dental health tips and clinic news.</p>
              <form className="flex gap-2">
                <input type="email" placeholder="Email address" className="bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm w-full outline-none focus:ring-2 focus:ring-blue-500" />
                <button className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-all"><ArrowRight size={20} /></button>
              </form>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-400 text-xs font-medium">
            <p>© {new Date().getFullYear()} CIT Dental Care. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Action Button (Mobile) */}
      <a 
        href="#book" 
        className="fixed bottom-6 right-6 md:hidden w-14 h-14 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center z-40 animate-bounce"
      >
        <Clock size={24} />
      </a>
    </div>
  );
};

export default App;
