import { useParams } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Navigation, Ambulance, Phone, Calendar, MapPin, Map, Shield } from 'lucide-react';

const BOOKINGS: Record<string, any> = {
  'OT-9843-A': {
    id: 'OT-9843-A',
    date: '12 May 2026, 14:30',
    hospital: 'Apollo Hospital',
    type: 'ICU Ambulance',
    status: 'Completed',
    duration: '45 mins',
    distance: '18.2 km',
    from: 'Cyber Hub, Gurugram',
    driver: {
      name: 'Ramesh Kumar',
      phone: '+91 98765 43210',
      experience: '8 Yrs Exp',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      rating: '4.9',
      trips: '1,245'
    }
  },
  'OT-7731-B': {
    id: 'OT-7731-B',
    date: '03 Apr 2026, 09:15',
    hospital: 'Medanta - The Medicity',
    type: 'Transport Ambulance',
    status: 'Completed',
    duration: '22 mins',
    distance: '8.4 km',
    from: 'Sector 56, Gurugram',
    driver: {
      name: 'Suresh Singh',
      phone: '+91 88888 77777',
      experience: '5 Yrs Exp',
      image: 'https://randomuser.me/api/portraits/men/45.jpg',
      rating: '4.7',
      trips: '830'
    }
  }
};

export function BookingDetails() {
  const { id } = useParams();
  const booking = BOOKINGS[id as string];

  if (!booking) {
    return <div className="min-h-screen bg-zinc-950 flex items-center justify-center text-white">Booking not found.</div>;
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8 relative">
      
      {/* Background Logo */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>

      <div className="max-w-2xl mx-auto mt-10 relative z-10">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Booking Details <span className="text-slate-500 text-lg">#{booking.id}</span></h1>
        
        <Card className="bg-white border-slate-200 shadow-sm p-6 mb-6 relative overflow-hidden">
           <div className="absolute top-0 right-0 p-4 opacity-[0.02] pointer-events-none">
             <Shield className="w-48 h-48" />
           </div>
           
           <div className="flex justify-between items-center mb-6 relative z-10">
              <div className="flex items-center gap-3">
                 <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-slate-900">Emergency Resolved</h2>
                    <p className="text-sm font-medium text-emerald-600">{booking.date}</p>
                 </div>
              </div>
           </div>

           <div className="space-y-6 relative z-10 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                 <div className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 bg-white text-slate-400 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">
                    <MapPin className="w-4 h-4 text-slate-600" />
                 </div>
                 <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-slate-200 bg-slate-50">
                    <p className="text-xs font-bold text-slate-500 uppercase mb-1">Picked Up At</p>
                    <p className="font-bold text-slate-900">{booking.from}</p>
                 </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                 <div className="flex items-center justify-center w-10 h-10 rounded-full border border-emerald-200 bg-emerald-50 text-slate-500 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-sm">
                    <Map className="w-4 h-4 text-emerald-600" />
                 </div>
                 <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-emerald-100 bg-emerald-50/50">
                    <p className="text-xs font-bold text-emerald-700 uppercase mb-1">Dropped At Hospital</p>
                    <p className="font-bold text-emerald-600">{booking.hospital}</p>
                 </div>
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-slate-100 relative z-10">
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <p className="text-xs font-bold text-slate-500 mb-1">Distance Driven</p>
                <p className="text-lg font-black text-slate-900">{booking.distance}</p>
             </div>
             <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
                <p className="text-xs font-bold text-slate-500 mb-1">Total Time</p>
                <p className="text-lg font-black text-slate-900">{booking.duration}</p>
             </div>
           </div>
        </Card>

        <h3 className="text-xl font-bold text-slate-900 mb-4">Pilot Details</h3>
        <Card className="bg-white border-slate-200 shadow-sm p-6 flex flex-col sm:flex-row gap-6 items-center">
           <img src={booking.driver.image} alt={booking.driver.name} className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-md" />
           <div className="flex-1 text-center sm:text-left">
              <h3 className="text-xl font-bold text-slate-900 mb-1">{booking.driver.name}</h3>
              <p className="text-sm font-medium text-slate-500 mb-3">{booking.type} Pilot • {booking.driver.experience}</p>
              
              <div className="flex gap-4 justify-center sm:justify-start">
                 <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
                    <Shield className="w-4 h-4 text-blue-600" /> {booking.driver.trips} Trips
                 </div>
                 <div className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
                    <span className="text-yellow-500 text-lg">★</span> {booking.driver.rating}
                 </div>
              </div>
           </div>
        </Card>
      </div>
    </div>
  );
}
