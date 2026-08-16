import React, { useState } from 'react';
import { 
  Car, CreditCard, FileText, TrendingUp, Landmark, Laptop, 
  Phone, Mail, MessageCircle, Send, Facebook, Sparkles, ArrowUpRight 
} from 'lucide-react';

const services = [
  {
    title: "Driving License Form Fill-up",
    category: "DOTM Nepal",
    desc: "Online application registration, appointment booking, category addition, and biometric scheduling.",
    icon: Car,
    color: "from-blue-500 to-indigo-600",
    msg: "Hi Online Hub Nepal, I need assistance with Driving License form fill-up."
  },
  {
    title: "National ID Card (NID) Support",
    category: "DOIDCR Government",
    desc: "Pre-enrollment registration, details verification, appointment slots, and Rastriya Parichayapatra support.",
    icon: CreditCard,
    color: "from-red-500 to-rose-600",
    msg: "Hi Online Hub Nepal, I need help with National ID Card registration."
  },
  {
    title: "PAN Card Registration",
    category: "IRD Nepal",
    desc: "Personal and Business PAN registration with Inland Revenue Department of Nepal.",
    icon: FileText,
    color: "from-cyan-500 to-blue-600",
    msg: "Hi Online Hub Nepal, I need to register for a PAN Card."
  },
  {
    title: "TMS Account Opening (NEPSE)",
    category: "Stock Market",
    desc: "Trade Management System (TMS) account creation for broker houses in Nepal and KYC verification.",
    icon: TrendingUp,
    color: "from-emerald-500 to-green-600",
    msg: "Hi Online Hub Nepal, I want to open a TMS stock trading account."
  },
  {
    title: "Government Online Services",
    category: "Public Sector",
    desc: "e-Passport pre-enrollment, Lok Sewa Aayog online application submissions, SSF, and CIT verification.",
    icon: Landmark,
    color: "from-amber-500 to-orange-600",
    msg: "Hi Online Hub Nepal, I need help with Government portal applications."
  },
  {
    title: "General Online Applications",
    category: "Digital Desk",
    desc: "College entrance forms, TU/CTEVT registrations, and official government portal submissions.",
    icon: Laptop,
    color: "from-purple-500 to-violet-600",
    msg: "Hi Online Hub Nepal, I need help with online application services."
  }
];

export default function App() {
  const [formData, setFormData] = useState({ name: '', phone: '', service: 'Driving License Form Fill-up', notes: '' });

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const text = `Hello Online Hub Nepal!%0A%0A*Name:* ${encodeURIComponent(formData.name)}%0A*Phone:* ${encodeURIComponent(formData.phone)}%0A*Service:* ${encodeURIComponent(formData.service)}%0A*Notes:* ${encodeURIComponent(formData.notes || 'None')}`;
    window.open(`https://wa.me/9779818483975?text=${text}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-[#080E21] text-slate-100 font-sans">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#080E21]/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <span className="text-xl font-black tracking-wider bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">
            ONLINE HUB NEPAL
          </span>
          <a 
            href="https://wa.me/9779818483975" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp: 9818483975</span>
          </a>
        </div>
      </nav>

      <section className="pt-36 pb-20 px-4 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-950/80 border border-blue-500/30 text-blue-400 text-xs font-semibold mb-6">
          <Sparkles className="w-4 h-4 text-red-400" />
          <span>Your Trusted Digital Service Partner in Nepal</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
          Fast & Reliable <span className="bg-gradient-to-r from-blue-400 to-red-400 bg-clip-text text-transparent">Online Services</span>
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8">
          Driving License, National ID, PAN Card, and NEPSE TMS online application processing.
        </p>
        <a
          href="https://wa.me/9779818483975"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-lg shadow-emerald-600/30"
        >
          <MessageCircle className="w-5 h-5" />
          <span>Apply via WhatsApp (+977 9818483975)</span>
        </a>
      </section>

      <section className="py-20 bg-[#0B132B] border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-extrabold text-white text-center mb-12">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="bg-[#0F172A] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between">
                  <div>
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center text-white mb-4`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-blue-400">{s.category}</span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2">{s.title}</h3>
                    <p className="text-xs text-slate-400 mb-6">{s.desc}</p>
                  </div>
                  <a 
                    href={`https://wa.me/9779818483975?text=${encodeURIComponent(s.msg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                  >
                    <span>Apply via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#0F172A] p-8 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-2xl font-bold text-white mb-4">Contact Info</h3>
            <p className="text-sm text-slate-300 flex items-center gap-2"><Phone className="w-4 h-4 text-blue-400" /> +977 9818483975</p>
            <p className="text-sm text-slate-300 flex items-center gap-2"><Mail className="w-4 h-4 text-red-400" /> bkbabu292@gmail.com</p>
            <p className="text-sm text-slate-300 flex items-center gap-2"><Facebook className="w-4 h-4 text-blue-500" /> fb.com/Onlinehubnepal2024</p>
          </div>
          <div className="lg:col-span-7 bg-[#0F172A] p-8 rounded-3xl border border-slate-800">
            <h3 className="text-2xl font-bold text-white mb-6">Quick Application Request</h3>
            <form onSubmit={handleFormSubmit} className="space-y-4 text-sm">
              <input 
                type="text" 
                required 
                placeholder="Full Name" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white" 
              />
              <input 
                type="tel" 
                required 
                placeholder="WhatsApp Number" 
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white" 
              />
              <select 
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
                className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700 text-white"
              >
                <option value="Driving License Form Fill-up">Driving License Form Fill-up</option>
                <option value="National ID Card Support">National ID Card Support</option>
                <option value="PAN Card Registration">PAN Card Registration</option>
                <option value="TMS Account Opening">NEPSE TMS Account Opening</option>
                <option value="Government Online Services">Government Online Services</option>
                <option value="Other Online Application">Other Online Applications</option>
              </select>
              <button 
                type="submit" 
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-white flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit & Chat on WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
