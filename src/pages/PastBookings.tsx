import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Navigation, CheckCircle2, Phone, Ambulance, ArrowLeft, HeartPulse } from 'lucide-react';

const PAST_BOOKINGS = [
  {
    id: 'OT-9843-A',
    date: '12 May 2026, 14:30',
    hospital: 'Apollo Hospital',
    type: 'ICU Ambulance',
    status: 'Completed',
    driver: {
      name: 'Ramesh Kumar',
      phone: '+91 98765 43210',
      image: 'https://randomuser.me/api/portraits/men/32.jpg'
    }
  },
  {
    id: 'OT-7731-B',
    date: '03 Apr 2026, 09:15',
    hospital: 'Medanta - The Medicity',
    type: 'Transport Ambulance',
    status: 'Completed',
    driver: {
      name: 'Suresh Singh',
      phone: '+91 88888 77777',
      image: 'https://randomuser.me/api/portraits/men/45.jpg'
    }
  }
];

export function PastBookings() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-red-500/30 p-4 md:p-8 relative">
      
      {/* Background Logo */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>

      <div className="max-w-4xl mx-auto pt-10 relative z-10">
        <Button variant="ghost" onClick={() => navigate('/')} className="mb-6 hover:bg-slate-200 border border-slate-200">
           <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Button>
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Past Bookings</h1>
        <div className="space-y-4">
          {PAST_BOOKINGS.map((booking) => (
            <a key={booking.id} href={`/booking/${booking.id}`} target="_blank" rel="noreferrer" className="block">
              <Card 
                className="bg-white border-slate-200 p-5 cursor-pointer shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="flex justify-between items-start mb-4">
                   <div>
                      <h3 className="font-bold text-lg text-slate-900 mb-1">{booking.hospital}</h3>
                      <p className="text-sm font-medium text-slate-500 flex items-center gap-2">
                         <Clock className="w-4 h-4" /> {booking.date}
                      </p>
                   </div>
                   <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {booking.status}
                   </div>
                </div>
                
                <div className="flex gap-6 pt-4 border-t border-slate-100 items-center justify-between">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                       <img src={booking.driver.image} alt={booking.driver.name} className="w-full h-full object-cover" />
                     </div>
                     <div>
                       <p className="text-sm font-bold text-slate-900">{booking.driver.name}</p>
                       <p className="text-xs text-slate-500">{booking.type}</p>
                     </div>
                   </div>
                   <span className="text-blue-600 text-sm font-bold group-hover:underline flex items-center gap-1">
                      View Details
                   </span>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
