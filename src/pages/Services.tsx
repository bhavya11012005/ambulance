import { Ambulance, MapPin, Clock, HeartPulse } from 'lucide-react';
import { Card } from '@/components/ui/card';

export function Services() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden relative pt-16">
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Our Premium Services</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">We provide state-of-the-art emergency logistics and medical support when you need it the most.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: Ambulance, title: 'Smart Ambulance Dispatch', desc: 'Auto-allocating the nearest ICU-equipped ambulance via our distributed network.' },
            { icon: MapPin, title: 'Green Corridor Routing', desc: 'Real-time traffic clearance logic ensuring the absolute fastest route to the assigned hospital.' },
            { icon: Clock, title: '24/7 AI & Human Support', desc: 'Instant chat support bridging the gap while help is on the way.' }
          ].map((s, i) => (
            <Card key={i} className="bg-white border-slate-200 p-8 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 border border-blue-100">
                <s.icon className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed">{s.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
