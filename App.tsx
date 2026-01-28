
import React, { useState } from 'react';
import { 
  ArrowRight, 
  MapPin, 
  Mail, 
  Phone, 
  Instagram, 
  Facebook, 
  Linkedin,
  Clock,
  CheckCircle2,
  PackageCheck,
  Search,
  Globe,
  Ship,
  Plane
} from 'lucide-react';
import Navigation from './components/Navigation';
import AIChatAssistant from './components/AIChatAssistant';
import { Page } from './types';
import { SERVICES, PRODUCTS, ICON_MAP } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [trackingId, setTrackingId] = useState('');
  const [isTracking, setIsTracking] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingId) return;
    setIsTracking(true);
    setTimeout(() => setIsTracking(false), 1500);
  };

  const renderHome = () => (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1577705998148-6da4f3963bc8?auto=format&fit=crop&q=80&w=2000" 
            alt="Logistic Ship and Port" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon via-maroon/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
              </span>
              Trusted Logistics Partner
            </div>
            <h1 className="text-5xl lg:text-8xl font-black text-white leading-[0.9] tracking-tighter">
              WE <span className="text-white opacity-70">IMPORT</span> FROM <span className="text-white underline decoration-red-500">CHINA</span>
            </h1>
            <p className="text-xl text-slate-100 max-w-lg leading-relaxed font-medium">
              চায়না থেকে পণ্য আনুন নিশ্চিন্তে, আমরা আছি আপনার পাশে। Experience the fastest door-to-door delivery with AIRWAVE.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setCurrentPage(Page.Contact)}
                className="bg-white text-maroon px-8 py-5 rounded-2xl font-black text-lg flex items-center gap-2 hover:bg-slate-100 hover:scale-105 transition-all shadow-2xl"
              >
                Start Importing <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={() => setCurrentPage(Page.AI_Assistant)}
                className="bg-maroon/40 backdrop-blur-md border border-white/20 text-white px-8 py-5 rounded-2xl font-bold flex items-center gap-2 hover:bg-maroon/60 transition-all"
              >
                Talk to AI Assistant
              </button>
            </div>
            <div className="flex items-center gap-8 pt-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-maroon bg-slate-200 flex items-center justify-center text-[10px] font-bold">U{i}</div>
                ))}
              </div>
              <div className="text-sm text-white font-medium">Joined by 1000+ Bangladeshi Business Owners</div>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/10 p-10 rounded-[48px] shadow-3xl relative">
              <div className="absolute -top-8 -right-8 bg-white text-maroon p-8 rounded-[32px] shadow-2xl animate-pulse">
                <Plane className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black text-white mb-8 tracking-tight">Check Shipping Rate</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">Type</label>
                    <select className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white outline-none focus:bg-white/20">
                      <option className="text-slate-900">Electronics</option>
                      <option className="text-slate-900">Clothing</option>
                      <option className="text-slate-900">Machinery</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-white/60 uppercase tracking-widest">Weight (KG)</label>
                    <input type="number" placeholder="0.0" className="w-full bg-white/10 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder:text-white/40 outline-none" />
                  </div>
                </div>
                <button className="w-full bg-white text-maroon font-black py-5 rounded-2xl hover:scale-[1.02] transition-all text-lg shadow-xl">Get Instant Quote</button>
                <p className="text-center text-[10px] text-white/40 font-bold uppercase tracking-widest">Call: 01346-857595</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Stats Section */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Air Freight', value: '7-12 Days', desc: 'Premium Service', icon: <Plane className="w-5 h-5" /> },
          { label: 'Sea Freight', value: '30-45 Days', desc: 'Bulk Import', icon: <Ship className="w-5 h-5" /> },
          { label: 'Tax & VAT', value: 'Included', desc: 'No Extra Cost', icon: <CheckCircle2 className="w-5 h-5" /> },
          { label: 'Sourcing', value: 'Expert', desc: 'China-wide', icon: <Search className="w-5 h-5" /> },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all relative group overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-20 transition-opacity">
                {stat.icon}
             </div>
            <div className="text-[10px] font-black text-maroon uppercase mb-3 tracking-[0.2em]">{stat.label}</div>
            <div className="text-4xl font-black text-slate-900 mb-1">{stat.value}</div>
            <div className="text-slate-400 font-bold text-xs uppercase tracking-widest">{stat.desc}</div>
          </div>
        ))}
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-6 space-y-20">
        <div className="text-center space-y-6 max-w-3xl mx-auto">
          <h2 className="text-5xl font-black text-slate-900 tracking-tight">Import Like a <span className="text-maroon">Pro</span></h2>
          <p className="text-xl text-slate-500 font-medium">AIRWAVE simplifies the complex world of international trade for your business.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div key={service.id} className="group p-10 bg-white border border-slate-100 rounded-[48px] hover:bg-maroon transition-all hover:-translate-y-2 shadow-sm">
              <div className="bg-red-50 text-maroon w-16 h-16 rounded-3xl flex items-center justify-center mb-10 group-hover:bg-white group-hover:scale-110 transition-all">
                {ICON_MAP[service.icon]}
              </div>
              <h3 className="text-2xl font-black mb-4 group-hover:text-white tracking-tight">{service.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed group-hover:text-white/70 font-medium">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="bg-maroon rounded-[60px] p-12 lg:p-28 relative overflow-hidden flex flex-col items-center text-center gap-10">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
          </div>
          <h2 className="text-5xl lg:text-7xl font-black text-white max-w-4xl leading-tight relative z-10 tracking-tighter">
            যাচান, যেমন চান <br/><span className="text-white opacity-50 underline decoration-white/20">সব পাবেন।</span>
          </h2>
          <div className="relative z-10 flex flex-col items-center gap-6">
            <button 
              onClick={() => setCurrentPage(Page.AI_Assistant)}
              className="bg-white text-maroon px-14 py-6 rounded-3xl font-black flex items-center gap-4 hover:scale-105 transition-all text-xl shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              Consult AI Assistant <ArrowRight className="w-6 h-6" />
            </button>
            <p className="text-white/60 font-bold uppercase tracking-[0.3em] text-xs">Call Us: 01346-857595</p>
          </div>
        </div>
      </section>
    </div>
  );

  const renderServices = () => (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-24">
      <div className="max-w-3xl">
        <h2 className="text-6xl font-black mb-8 tracking-tighter">Premium <span className="text-maroon">Logistics</span></h2>
        <p className="text-2xl text-slate-500 font-medium leading-relaxed">We take the risk out of importing. Verified factories, safe warehouses, and lightning fast shipping.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {SERVICES.map((s, i) => (
          <div key={s.id} className={`p-12 rounded-[56px] border border-slate-100 ${i % 2 === 0 ? 'bg-white' : 'bg-maroon text-white'}`}>
            <div className={`w-20 h-20 rounded-[28px] flex items-center justify-center mb-10 ${i % 2 === 0 ? 'bg-red-50 text-maroon shadow-inner' : 'bg-white text-maroon'}`}>
              {ICON_MAP[s.icon]}
            </div>
            <h3 className="text-4xl font-black mb-6 tracking-tight">{s.title}</h3>
            <p className={`text-xl leading-relaxed mb-10 font-medium ${i % 2 === 0 ? 'text-slate-500' : 'text-white/70'}`}>
              {s.description}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['Live Updates', 'Full Insurance', 'Tax Included', 'Custom Docs'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-maroon bg-white rounded-full p-0.5" />
                  <span className="font-bold text-sm uppercase tracking-wider">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="max-w-7xl mx-auto px-6 py-20 space-y-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="max-w-2xl">
          <h2 className="text-6xl font-black mb-8 tracking-tighter">Market <span className="text-maroon">Insights</span></h2>
          <p className="text-2xl text-slate-500 font-medium">Discover top-selling items sourced directly from Chinese manufacturing hubs.</p>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-6 scrollbar-hide">
          {['All Categories', 'Electronics', 'Industrial', 'Lifestyle'].map((cat) => (
            <button key={cat} className="whitespace-nowrap px-8 py-4 rounded-3xl font-black bg-white border border-slate-100 text-slate-500 hover:bg-maroon hover:text-white transition-all shadow-sm uppercase text-xs tracking-widest">
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {PRODUCTS.map((p) => (
          <div key={p.id} className="group bg-white rounded-[56px] overflow-hidden border border-slate-100 shadow-sm hover:shadow-3xl transition-all">
            <div className="h-80 overflow-hidden relative">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-maroon/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-6 py-2 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-maroon">
                {p.category}
              </div>
            </div>
            <div className="p-10 space-y-6">
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">{p.name}</h3>
              <p className="text-slate-500 leading-relaxed font-medium text-sm">{p.description}</p>
              <button className="w-full bg-slate-50 text-slate-900 font-black py-5 rounded-[24px] flex items-center justify-center gap-3 group-hover:bg-maroon group-hover:text-white transition-all uppercase text-xs tracking-widest">
                Import Details <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTracking = () => (
    <div className="max-w-7xl mx-auto px-6 py-20 min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-[64px] p-10 lg:p-24 border border-slate-100 shadow-3xl space-y-16">
        <div className="text-center space-y-6">
          <div className="inline-block p-6 bg-red-50 text-maroon rounded-[32px] mb-6 shadow-inner">
            <PackageCheck className="w-12 h-12" />
          </div>
          <h2 className="text-5xl font-black tracking-tight">Real-time <span className="text-maroon">Tracking</span></h2>
          <p className="text-xl text-slate-400 font-medium">Keep an eye on your journey from China to your warehouse.</p>
        </div>

        <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-8 top-1/2 -translate-y-1/2 w-8 h-8 text-slate-300" />
            <input 
              type="text" 
              value={trackingId}
              onChange={(e) => setTrackingId(e.target.value)}
              placeholder="AIR-XXXXXXX-BD" 
              className="w-full bg-slate-50 border-4 border-slate-50 focus:border-maroon focus:bg-white rounded-[32px] py-8 pl-20 pr-8 outline-none transition-all text-2xl font-black placeholder:text-slate-200"
            />
          </div>
          <button 
            disabled={isTracking}
            className="bg-maroon text-white px-14 py-8 rounded-[32px] font-black text-xl hover:opacity-90 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-maroon/20"
          >
            {isTracking ? 'Searching...' : 'Track Ship'}
          </button>
        </form>

        {trackingId && !isTracking && (
          <div className="bg-slate-50 rounded-[48px] p-12 space-y-12 animate-in fade-in slide-in-from-bottom duration-700">
            <div className="flex items-center justify-between border-b border-slate-200 pb-10">
              <div>
                <span className="text-xs font-black text-slate-300 uppercase tracking-[0.3em]">Current Status</span>
                <div className="text-3xl font-black text-maroon mt-2">In Transit - Air</div>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-slate-300 uppercase tracking-[0.3em]">Arrival Goal</span>
                <div className="text-3xl font-black text-slate-900 mt-2">3 Days Left</div>
              </div>
            </div>
            
            <div className="space-y-12 relative">
              <div className="absolute left-5 top-2 bottom-2 w-1 bg-slate-200 rounded-full"></div>
              {[
                { status: 'Customs Cleared', location: 'Dhaka Airport', date: 'Today, 10:30 AM', completed: true },
                { status: 'In Transit to Dhaka', location: 'Guangzhou Air Hub', date: 'Yesterday, 04:00 PM', completed: true },
                { status: 'Quality Inspected', location: 'AIRWAVE Warehouse CN', date: '2 Days Ago', completed: true },
                { status: 'Order Verified', location: 'Supplier Plant', date: '3 Days Ago', completed: true },
              ].map((step, i) => (
                <div key={i} className="flex gap-10 items-start relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shadow-lg ${step.completed ? 'bg-maroon text-white' : 'bg-slate-200 text-slate-400'}`}>
                    {step.completed ? <CheckCircle2 className="w-6 h-6" /> : <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>}
                  </div>
                  <div className="flex-1">
                    <div className="text-xl font-black text-slate-900">{step.status}</div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">{step.location}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-black text-maroon uppercase tracking-widest">{step.date}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-24">
      <div className="space-y-16">
        <div className="space-y-8">
          <h2 className="text-7xl font-black tracking-tighter leading-[0.9]">GET IN <span className="text-maroon">TOUCH</span></h2>
          <p className="text-2xl text-slate-500 font-medium leading-relaxed">
            চায়না থেকে নিরাপদ আমদানির জন্য আজই যোগাযোগ করুন। Our support team is ready to assist your growth.
          </p>
        </div>

        <div className="space-y-8">
          {[
            { icon: <Phone />, label: 'Hotline', value: '01346-857595' },
            { icon: <Mail />, label: 'Email Support', value: 'contact@airwavebd.com' },
            { icon: <MapPin />, label: 'Headquarters', value: 'Banani Tower, Dhaka' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-8 p-8 bg-white rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all group">
              <div className="bg-red-50 text-maroon p-6 rounded-3xl group-hover:bg-maroon group-hover:text-white transition-all">
                {item.icon}
              </div>
              <div>
                <div className="text-xs font-black text-slate-300 uppercase tracking-[0.3em] mb-1">{item.label}</div>
                <div className="text-2xl font-black text-slate-900">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-6">
          {[Facebook, Instagram, Linkedin].map((Icon, i) => (
            <a key={i} href="https://www.facebook.com/profile.php?id=61581855575163" className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-maroon transition-all shadow-xl">
              <Icon className="w-6 h-6" />
            </a>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[64px] p-12 lg:p-16 border border-slate-100 shadow-3xl">
        <form className="space-y-8">
          <div className="space-y-4">
             <h3 className="text-3xl font-black tracking-tight">Import Inquiry</h3>
             <p className="text-slate-400 font-medium">Fill in your details for a customized sourcing report.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Your Name</label>
              <input type="text" className="w-full bg-slate-50 border-4 border-slate-50 focus:border-maroon focus:bg-white rounded-3xl px-8 py-5 outline-none transition-all font-bold" />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Phone</label>
              <input type="tel" className="w-full bg-slate-50 border-4 border-slate-50 focus:border-maroon focus:bg-white rounded-3xl px-8 py-5 outline-none transition-all font-bold" />
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Requirement (Product, Weight, Air/Sea)</label>
            <textarea rows={5} className="w-full bg-slate-50 border-4 border-slate-50 focus:border-maroon focus:bg-white rounded-[32px] px-8 py-5 outline-none transition-all font-bold"></textarea>
          </div>
          <button className="w-full bg-maroon text-white font-black py-7 rounded-[32px] text-xl hover:opacity-90 transition-all shadow-2xl shadow-maroon/20">
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );

  const renderAIAssistant = () => (
    <div className="max-w-7xl mx-auto px-6 py-24 flex flex-col items-center gap-16">
      <div className="text-center space-y-8 max-w-3xl">
        <h2 className="text-7xl font-black tracking-tighter">AI SOURCING <span className="text-maroon">LAB</span></h2>
        <p className="text-2xl text-slate-500 font-medium leading-relaxed">Ask anything about Chinese markets, shipping methods, or factory verification. Our AI is trained on AIRWAVE logistics data.</p>
      </div>
      <AIChatAssistant />
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col selection:bg-maroon selection:text-white">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-1">
        {currentPage === Page.Home && renderHome()}
        {currentPage === Page.Services && renderServices()}
        {currentPage === Page.Products && renderProducts()}
        {currentPage === Page.Tracking && renderTracking()}
        {currentPage === Page.Contact && renderContact()}
        {currentPage === Page.AI_Assistant && renderAIAssistant()}
      </main>

      <footer className="bg-slate-900 text-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 pb-24 border-b border-white/5">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="bg-maroon p-2.5 rounded-xl text-white">
                  <Globe className="w-6 h-6" />
                </div>
                <span className="text-3xl font-black tracking-tighter">AIRWAVE</span>
              </div>
              <p className="text-slate-500 leading-relaxed font-medium">
                Premier China-to-Bangladesh trade bridge. Simplifying cross-border logistics since inception. Trusted by thousands.
              </p>
            </div>
            
            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white/40 mb-10">Solutions</h4>
              <ul className="space-y-5 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                {['Direct Sourcing', 'Customs Support', 'Bulk Shipping', 'Sample Inspection'].map(l => (
                  <li key={l}><button className="hover:text-maroon transition-colors">{l}</button></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white/40 mb-10">Air vs Sea</h4>
              <ul className="space-y-5 text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                {['Air Cargo (8-12 Days)', 'Sea LCL (35-45 Days)', 'FCL Containers', 'E-packet Small'].map(l => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="font-black text-xs uppercase tracking-[0.3em] text-white/40 mb-10">Social Impact</h4>
              <p className="text-sm text-slate-500 font-medium">Join our Facebook community for daily market trends.</p>
              <a 
                href="https://www.facebook.com/profile.php?id=61581855575163" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 bg-maroon px-10 py-5 rounded-2xl font-black text-sm hover:opacity-90 transition-all shadow-2xl shadow-maroon/20 uppercase tracking-widest"
              >
                <Facebook className="w-5 h-5" />
                Follow Us
              </a>
            </div>
          </div>
          
          <div className="pt-16 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-black uppercase tracking-[0.3em] text-slate-600">
            <p>© 2024 AIRWAVE Logistics & Import. Engineered for Growth.</p>
            <div className="flex gap-12">
              <a href="#" className="hover:text-maroon">Terms</a>
              <a href="#" className="hover:text-maroon">Privacy</a>
              <a href="#" className="hover:text-maroon">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
