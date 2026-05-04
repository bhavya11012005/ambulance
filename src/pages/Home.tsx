import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { AlertCircle, Phone, ArrowRight, ShieldAlert, HeartPulse, Stethoscope, Clock, ShieldCheck, Ambulance, MapPin, Mail, Instagram, Twitter, Facebook } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const SPECIALISTS = [
  { name: 'Dr. Vivek Jawali', spec: 'Cardiothoracic Surgery', exp: '40+ Yrs', hospital: 'Fortis Hospital', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
  { name: 'Dr. Sandeep Vaishya', spec: 'Neurosurgery', exp: '23+ Yrs', hospital: 'Medanta - The Medicity', image: 'https://randomuser.me/api/portraits/men/50.jpg' },
  { name: 'Dr. Anoop Misra', spec: 'Endocrinology', exp: '30+ Yrs', hospital: 'Fortis Escorts', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Dr. Randeep Guleria', spec: 'Pulmonology', exp: '25+ Yrs', hospital: 'Medanta', image: 'https://randomuser.me/api/portraits/men/60.jpg' },
];

const HOSPITAL_IMAGES = [
  "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&q=80&w=400&h=200",
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400&h=200",
  "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=400&h=200",
  "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=400&h=200",
  "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=400&h=200",
];

export function Home() {
  const navigate = useNavigate();
  const [isTriggered, setIsTriggered] = useState(false);
  const [nearbyAmbulances, setNearbyAmbulances] = useState(0);

  useEffect(() => {
    // Generate random available ambulances on load
    setNearbyAmbulances(Math.floor(Math.random() * 5) + 3);
  }, []);

  const handleEmergency = () => {
    setIsTriggered(true);
    // Simulate background call
    const telLink = document.createElement('a');
    telLink.href = "tel:112";
    telLink.click();

    setTimeout(() => {
      navigate('/emergency', { state: { fromSmsLink: true } });
    }, 3500);
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-red-500/30 overflow-hidden relative">
      
      {/* Background Logo */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 inset-x-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('home')}>
            <HeartPulse className="w-6 h-6 text-red-600" />
            <span className="font-bold text-xl text-slate-900">OneTap <span className="text-red-600">SOS</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
            <button onClick={() => scrollTo('home')} className="hover:text-slate-900 transition-colors">Home</button>
            <a href="/services" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">Services</a>
            <a href="/specialists" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">Specialists</a>
            <a href="/past-bookings" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">Past Bookings</a>
            <a href="/about" target="_blank" rel="noopener noreferrer" className="hover:text-slate-900 transition-colors">Our Story</a>
            <button onClick={() => scrollTo('home')} className="text-red-600 hover:text-white hover:bg-red-600 font-bold border border-red-600 bg-red-50 px-4 py-1.5 rounded-full transition-colors">
              Book Ambulance
            </button>
          </div>
          {/* Mobile menu could go here, but omitted for simplicity */}
          <div className="md:hidden">
            <Button variant="outline" size="sm" className="bg-red-50 text-red-600 border-red-200" onClick={() => scrollTo('home')}>
              SOS
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-16 relative z-10">
        {/* HERO SECTION */}
        <section id="home" className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-red-600/5 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 w-full max-w-4xl mx-auto flex flex-col items-center text-center">
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              onClick={() => navigate('/nearby')}
              className="mb-4 inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-4 py-2 rounded-full text-emerald-600 text-sm font-bold cursor-pointer hover:bg-emerald-100 transition-colors shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
              </span>
              {nearbyAmbulances} ICU Ambulances Nearby Now
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-6">
              Lightning Fast <br className="hidden md:block"/> <span className="text-red-600">Emergency Response</span>
            </motion.h1>
            
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="text-lg text-slate-600 max-w-2xl mx-auto mb-16">
              Press the SOS button below to instantly alert authorities, notify your loved ones, and auto-dispatch an ambulance with AI-powered hospital assignment.
            </motion.p>

            <div className="relative w-full flex justify-center py-4 mb-8">
              <motion.div
                animate={{ scale: [1, 1.25, 1.6], opacity: [0.15, 0.05, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                className="absolute inset-0 m-auto w-72 h-72 bg-red-600 rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1.3], opacity: [0.3, 0.1, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
                className="absolute inset-0 m-auto w-64 h-64 bg-red-600 rounded-full"
              />

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={handleEmergency}
                disabled={isTriggered}
                className="relative z-10 w-56 h-56 rounded-full bg-gradient-to-b from-red-500 to-red-700 shadow-[0_0_50px_rgba(239,68,68,0.3)] border-4 border-red-300 flex flex-col items-center justify-center text-white font-bold tracking-widest outline-none transition-shadow hover:shadow-[0_0_80px_rgba(239,68,68,0.5)]"
              >
                <div className="absolute inset-3 rounded-full border border-white/30" />
                <AlertCircle className="w-16 h-16 mb-2" />
                <span className="text-3xl font-black">SOS</span>
                <span className="text-xs mt-1 font-semibold text-red-100">TAP TO BOOK</span>
              </motion.button>
            </div>

            {isTriggered && (
              <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md mx-auto">
                <Card className="p-5 border-slate-200 bg-white border-l-4 border-l-emerald-500 text-slate-800 flex items-start gap-4 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-[0.03] pointer-events-none">
                    <ShieldAlert className="w-24 h-24" />
                  </div>
                  <div className="bg-emerald-50 p-2.5 rounded-full mt-1 border border-emerald-100 shrink-0">
                    <Phone className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div className="relative text-left w-full">
                    <p className="text-sm font-bold mb-1 text-slate-900">Emergency Initiated</p>
                    <div className="space-y-2 mb-3">
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Calling Immediate Response...
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Alerting Emergency Contacts...
                      </p>
                      <p className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        Securing Smart Tracking Link...
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 w-fit px-3 py-1.5 rounded-full">
                      <span>Routing to Triage</span>
                      <motion.div animate={{ x: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 1 }}>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
            
            {/* Hospital Partners Marquee */}
            <div className="w-full mt-24 mb-4 overflow-hidden mask-image-fade">
              <p className="text-sm font-bold text-slate-400 mb-6 uppercase tracking-wider text-center">Auto-routing to elite hospital partners</p>
              <div className="flex w-full overflow-hidden">
                <motion.div 
                  initial={{ x: 0 }}
                  animate={{ x: "-50%" }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="flex gap-6 whitespace-nowrap px-3"
                >
                  {[...HOSPITAL_IMAGES, ...HOSPITAL_IMAGES].map((img, i) => (
                    <div key={i} className="relative w-64 h-32 rounded-2xl overflow-hidden shrink-0 border border-slate-200/50 shadow-sm">
                      <div className="absolute inset-0 bg-slate-900/10 z-10 hover:bg-transparent transition-colors" />
                      <img src={img} alt="Hospital Partner" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>

            {/* Positive Quote */}
            <div className="w-full mt-16 mb-24 px-4 flex justify-center">
              <div className="max-w-3xl border-l-4 border-red-500 bg-white shadow-sm p-8 rounded-r-2xl italic text-center mx-auto">
                <p className="text-xl md:text-2xl font-serif text-slate-700 leading-relaxed font-medium">
                  "Life is precious, and every second matters. We are dedicated to bringing hope and healing when you need it most."
                </p>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 pt-16 pb-8 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <HeartPulse className="w-6 h-6 text-red-500" />
              <span className="font-bold text-xl text-white">OneTap <span className="text-red-500">SOS</span></span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6 text-sm">Saving lives through connected intelligence. Premium emergency dispatch and care coordination network.</p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-red-500 hover:text-white transition-colors"><Twitter className="w-5 h-5"/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-red-500 hover:text-white transition-colors"><Facebook className="w-5 h-5"/></a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-red-500 hover:text-white transition-colors"><Instagram className="w-5 h-5"/></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                <span>Level 4, Cyber Hub<br/>Gurugram, Haryana 122002</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 shrink-0" />
                <a href="tel:18001234567" className="hover:text-white">1800-123-4567 (Toll Free)</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 shrink-0" />
                <a href="mailto:support@onetapsos.in" className="hover:text-white">support@onetapsos.in</a>
              </li>
            </ul>
          </div>

          <div>
             <h4 className="text-white font-bold mb-4">Partner Hospitals</h4>
             <ul className="space-y-2 text-sm text-slate-400">
               <li>Medanta - The Medicity</li>
               <li>Apollo Hospitals</li>
               <li>Fortis Healthcare</li>
               <li>AIIMS</li>
             </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-4 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
          &copy; {new Date().getFullYear()} OneTap SOS Medical Logistics. All rights reserved. Not a replacement for 112 in non-partnered regions.
        </div>
      </footer>
    </div>
  );
}

