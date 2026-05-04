import { Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { EmergencyInput } from './pages/EmergencyInput';
import { LiveTracking } from './pages/LiveTracking';
import { About } from './pages/About';
import { PastBookings } from './pages/PastBookings';
import { BookingDetails } from './pages/BookingDetails';
import { NearbyAmbulances } from './pages/NearbyAmbulances';
import { Services } from './pages/Services';
import { Specialists } from './pages/Specialists';
import { ChatSupport } from './components/ChatSupport';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-red-200 selection:text-red-900 relative">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/emergency" element={<EmergencyInput />} />
        <Route path="/tracking" element={<LiveTracking />} />
        <Route path="/about" element={<About />} />
        <Route path="/past-bookings" element={<PastBookings />} />
        <Route path="/booking/:id" element={<BookingDetails />} />
        <Route path="/nearby" element={<NearbyAmbulances />} />
        <Route path="/services" element={<Services />} />
        <Route path="/specialists" element={<Specialists />} />
      </Routes>
      <ChatSupport />
    </div>
  );
}
