import { MapPin, Stethoscope, HeartPulse } from 'lucide-react';
import { Card } from '@/components/ui/card';

const SPECIALISTS = [
  { name: 'Dr. Vivek Jawali', spec: 'Cardiothoracic Surgery', exp: '40+ Yrs', hospital: 'Fortis Hospital', image: 'https://randomuser.me/api/portraits/men/44.jpg' },
  { name: 'Dr. Sandeep Vaishya', spec: 'Neurosurgery', exp: '23+ Yrs', hospital: 'Medanta - The Medicity', image: 'https://randomuser.me/api/portraits/men/50.jpg' },
  { name: 'Dr. Anoop Misra', spec: 'Endocrinology', exp: '30+ Yrs', hospital: 'Fortis Escorts', image: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: 'Dr. Randeep Guleria', spec: 'Pulmonology', exp: '25+ Yrs', hospital: 'Medanta', image: 'https://randomuser.me/api/portraits/men/60.jpg' },
];

export function Specialists() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden relative pt-16">
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-16 relative z-10">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Top Specialists Available</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">Our auto-triage AI automatically assigns you to the best specialist in our premium network: Apollo, Medanta, AIIMS, and Fortis.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SPECIALISTS.map((doc, i) => (
            <Card key={i} className="bg-white border-slate-200 overflow-hidden group shadow-sm hover:shadow-md transition-shadow">
              <div className="h-56 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent z-10" />
                <img src={doc.image} alt={doc.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-6 relative z-20 -mt-10">
                <h3 className="text-xl font-bold text-white drop-shadow-md mb-2">{doc.name}</h3>
                <p className="text-blue-500 text-sm font-bold mb-4">{doc.spec}</p>
                <div className="space-y-3 text-sm font-medium text-slate-600">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-500"><Stethoscope className="w-4 h-4"/> Experience:</span>
                    <span className="text-slate-800 font-semibold">{doc.exp}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-500"><MapPin className="w-4 h-4"/> Network:</span>
                    <span className="text-slate-800 font-semibold text-right max-w-[120px] truncate">{doc.hospital}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
