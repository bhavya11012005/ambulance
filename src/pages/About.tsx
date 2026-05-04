import { ShieldCheck, HeartPulse } from 'lucide-react';

export function About() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex flex-col items-center">
      
      {/* Background Logo */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>

      <div className="w-full h-[60vh] bg-slate-900 relative flex items-center justify-center overflow-hidden z-10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1587556627622-484ef9ce0825?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent" />
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
          <HeartPulse className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6">Redefining Emergency<br/>Medical Logistics</h1>
          <p className="text-xl text-slate-300 font-medium">Every second saved is a life saved.</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-24 relative z-10 text-center">
        <ShieldCheck className="w-16 h-16 text-emerald-500 mx-auto mb-8" />
        <h2 className="text-4xl font-bold text-slate-900 mb-8">Our Mission</h2>
        <p className="text-xl text-slate-600 leading-relaxed font-medium">
          We started with a simple belief: in an emergency, every second is a matter of life and death. 
          Traditional dispatch lines suffer from delays, ambiguity, and lack of real-time tracking. 
          OneTap SOS bridges the gap by combining immediate GPS tracking, AI-driven hospital triage, 
          and a smart green corridor to ensure you get the absolute best care without losing precious minutes.
        </p>
      </div>

      <div className="w-full bg-white border-y border-slate-200 py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Connected Intelligence</h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium mb-6">
              Our platform connects directly with the top-tier hospital networks to check bed availability in real-time. The AI dispatcher analyzes user-reported symptoms and vital anomalies to select the closest hospital with the *right* specialist.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">
              We work alongside local authorities to request "Green Corridors" digitally. Real-time traffic data allows us to weave through urban density when it matters most.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center">
              <h4 className="text-3xl font-black text-blue-600 mb-2">240s</h4>
              <p className="text-sm font-bold text-slate-500">Average Disptach Time</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center">
              <h4 className="text-3xl font-black text-blue-600 mb-2">99%</h4>
              <p className="text-sm font-bold text-slate-500">Uptime Reliability</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center">
              <h4 className="text-3xl font-black text-blue-600 mb-2">10k+</h4>
              <p className="text-sm font-bold text-slate-500">Lives Impacted</p>
            </div>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center">
              <h4 className="text-3xl font-black text-blue-600 mb-2">15</h4>
              <p className="text-sm font-bold text-slate-500">Partner Networks</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
