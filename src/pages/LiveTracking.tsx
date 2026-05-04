import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import L from 'leaflet';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, CheckCircle2, ShieldPlus, Activity, MapPin, Navigation, ArrowRight, Ambulance } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

// Fix for default Leaflet icons in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons
const userIcon = L.divIcon({
  html: '<div class="flex items-center justify-center w-8 h-8 bg-red-500 rounded-full border-2 border-white shadow-lg text-white text-sm">📍</div>',
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 16]
});

const ambulanceIcon = L.divIcon({
  html: '<div class="flex items-center justify-center w-10 h-10 bg-white rounded-full border-2 border-blue-500 shadow-xl text-xl">🚑</div>',
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 20]
});

const hospitalIcon = L.divIcon({
  html: '<div class="flex items-center justify-center w-10 h-10 bg-white rounded-full border-2 border-emerald-500 shadow-xl text-xl">🏥</div>',
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 20]
});

const PREMIUM_HOSPITALS = [
  'Apollo Hospital',
  'Medanta - The Medicity',
  'Fortis Escorts Heart Institute',
  'AIIMS New Delhi',
  'Asian Institute of Medical Sciences',
  'Amrita Hospital'
];

// Haversine calculation for simulated distance
function getDistanceInKm(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

type Phase = 'TO_USER' | 'AT_USER' | 'TO_HOSPITAL' | 'AT_HOSPITAL' | 'COMPLETED';

export function LiveTracking() {
  const routerState = useLocation().state;
  const navigate = useNavigate();
  
  const [assignedHospital] = useState(() => PREMIUM_HOSPITALS[Math.floor(Math.random() * PREMIUM_HOSPITALS.length)]);
  const [assignedDoctorExp] = useState(() => Math.floor(Math.random() * 15) + 10);
  
  const userPos: [number, number] = routerState?.location ? [routerState.location.lat, routerState.location.lng] : [28.6139, 77.2090];
  const startAmbulancePos: [number, number] = [userPos[0] + 0.02, userPos[1] + 0.02];
  
  // Real coordinates based on assigned hospital name
  let assignedHospitalPos: [number, number] = [28.5661, 77.2100]; // AIIMS Delhi default
  if (assignedHospital.includes('Apollo')) assignedHospitalPos = [28.5284, 77.2833];
  else if (assignedHospital.includes('Medanta')) assignedHospitalPos = [28.4312, 77.0498];
  else if (assignedHospital.includes('Fortis')) assignedHospitalPos = [28.5606, 77.2721];
  else if (assignedHospital.includes('Asian')) assignedHospitalPos = [28.4239, 77.3069];
  else if (assignedHospital.includes('Amrita')) assignedHospitalPos = [28.4253, 77.3323];

  const hospitalPos: [number, number] = assignedHospitalPos;
  
  const [phase, setPhase] = useState<Phase>('TO_USER');
  const [ambulancePos, setAmbulancePos] = useState<[number, number]>(startAmbulancePos);
  
  const initialDistanceToUser = getDistanceInKm(startAmbulancePos[0], startAmbulancePos[1], userPos[0], userPos[1]);
  const initialDistanceToHospital = getDistanceInKm(userPos[0], userPos[1], hospitalPos[0], hospitalPos[1]);
  
  const [distance, setDistance] = useState(initialDistanceToUser);
  const [eta, setEta] = useState(Math.max(1, Math.ceil(initialDistanceToUser * 3)));
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== 'TO_USER' && phase !== 'TO_HOSPITAL') return;

    const interval = setInterval(() => {
      setAmbulancePos((prev) => {
        const targetPos = phase === 'TO_USER' ? userPos : hospitalPos;
        const baseDistance = phase === 'TO_USER' ? initialDistanceToUser : initialDistanceToHospital;
        
        const latDiff = targetPos[0] - prev[0];
        const lngDiff = targetPos[1] - prev[1];
        
        // Move closer each tick
        const step = phase === 'TO_USER' ? 0.15 : 0.1; // slightly slower to hospital to view route
        const nextLat = prev[0] + latDiff * step;
        const nextLng = prev[1] + lngDiff * step;

        const newDistance = getDistanceInKm(nextLat, nextLng, targetPos[0], targetPos[1]);
        setDistance(newDistance);
        
        const progressVal = Math.min(100, Math.max(0, 100 - (newDistance / baseDistance) * 100));
        setProgress(progressVal);
        
        // Auto transition logic
        if (progressVal >= 99 || newDistance <= 0.05) {
           setProgress(100);
           setDistance(0);
           if (phase === 'TO_USER') setPhase('AT_USER');
           if (phase === 'TO_HOSPITAL') setPhase('AT_HOSPITAL');
           return targetPos;
        }

        return [nextLat, nextLng];
      });
      
      setEta((prev) => Math.max(1, prev - 1));
    }, 2000);

    return () => clearInterval(interval);
  }, [phase]);

  // Handle AT_HOSPITAL auto ending
  useEffect(() => {
    if (phase === 'AT_HOSPITAL') {
      setTimeout(() => setPhase('COMPLETED'), 3000);
    }
  }, [phase]);

  const handleBoardAmbulance = () => {
    setPhase('TO_HOSPITAL');
    setProgress(0);
    setDistance(initialDistanceToHospital);
    setEta(Math.max(1, Math.ceil(initialDistanceToHospital * 2))); // Fast green corridor speed
  };

  if (!routerState) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-500 bg-slate-50">
        <MapPin className="w-12 h-12 text-slate-300 mb-4" />
        <p className="font-medium text-slate-600">No active emergency session.</p>
        <Button variant="link" onClick={() => navigate('/')} className="mt-2 text-blue-600">Return to Home</Button>
      </div>
    );
  }

  const { analysis } = routerState;

  if (phase === 'COMPLETED') {
    return (
      <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 p-6 items-center justify-center">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-md w-full space-y-6">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-2">Hospital Reached!</h1>
            <p className="text-slate-500 text-sm mb-6">Patient has been safely handed over to the emergency staff.</p>
          </div>
          
          <Card className="bg-white border-slate-200 p-4 space-y-4 shadow-sm">
            <div className="flex items-start gap-4">
              <div className="bg-blue-50 p-2 rounded-lg shrink-0 mt-1">
                 <ShieldPlus className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Feedback Form Sent</h4>
                <p className="text-sm text-slate-500">An SMS link has been sent to the registered number. Please share your experience.</p>
              </div>
            </div>
            <div className="h-px bg-slate-100 w-full" />
            <div className="flex items-start gap-4">
              <div className="bg-pink-50 p-2 rounded-lg shrink-0 mt-1">
                 <Phone className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-900">Follow-up Call Scheduled</h4>
                <p className="text-sm text-slate-500">Our medical team will call you automatically in 24 hours to check on the patient's recovery.</p>
              </div>
            </div>
          </Card>

          <Button onClick={() => navigate('/')} className="w-full bg-slate-900 text-white hover:bg-slate-800 h-12 font-bold text-lg rounded-xl">
            Close Session
          </Button>
        </motion.div>
      </div>
    );
  }

  const mapCenter = phase === 'TO_HOSPITAL' || phase === 'AT_HOSPITAL' ? hospitalPos : userPos;

  return (
    <div className="flex flex-col h-screen bg-slate-50 relative overflow-hidden">
      {/* Top Banner */}
      <div className="absolute top-0 left-0 right-0 bg-white/90 backdrop-blur-md p-4 border-b border-slate-200 shadow-sm z-20 safe-top">
        <div className="flex justify-between items-center max-w-md mx-auto w-full">
          <div>
            <h1 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-600 animate-pulse" />
              Live Emergency Tracking
            </h1>
            <p className="text-xs text-slate-500 font-medium">Auto-assigned Unit: {analysis?.ambulanceType || 'ICU Ambulance'}</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black tracking-tight text-emerald-600">{phase.includes('AT') ? 'Arrived' : `${eta}m`}</span>
            {!phase.includes('AT') && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ETA</p>}
          </div>
        </div>
      </div>

      {/* Map Area */}
      <div className="absolute inset-0 z-0">
        <MapContainer 
          center={mapCenter} 
          zoom={14} 
          scrollWheelZoom={false} 
          zoomControl={false}
          className="h-full w-full grayscale-[20%]"
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <Marker position={userPos} icon={userIcon}>
            <Popup>Pickup Location</Popup>
          </Marker>

          <Marker position={ambulancePos} icon={ambulanceIcon}>
            <Popup>Ambulance</Popup>
          </Marker>

          {/* Draw route: Ambulance -> Target */}
          {phase === 'TO_USER' && (
            <Polyline 
              positions={[ambulancePos, userPos]} 
              pathOptions={{ color: '#ef4444', weight: 4, dashArray: '8, 8', lineCap: 'round' }} 
            />
          )}

          {(phase === 'TO_HOSPITAL' || phase === 'AT_HOSPITAL') && (
            <>
              <Marker position={hospitalPos} icon={hospitalIcon}>
                <Popup>Assigned Hospital</Popup>
              </Marker>
              <Polyline 
                positions={[ambulancePos, hospitalPos]} 
                pathOptions={{ color: '#10b981', weight: 6, lineCap: 'round' }} 
              />
              <Polyline 
                positions={[userPos, hospitalPos]} 
                pathOptions={{ color: '#10b981', weight: 4, dashArray: '5,5', opacity: 0.4 }} 
              />
            </>
          )}

        </MapContainer>
      </div>

      {/* Bottom Sheet UI */}
      <AnimatePresence>
        <motion.div 
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl p-5 pb-8 shadow-[0_-10px_50px_rgba(0,0,0,0.1)] z-10 rounded-t-3xl border-t border-slate-200 max-h-[65vh] overflow-y-auto"
        >
          <div className="max-w-md mx-auto space-y-4 flex flex-col pt-2">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto self-center mb-1 absolute top-3 left-1/2 -translate-x-1/2" />
            
            {(phase === 'TO_USER' || phase === 'AT_USER') && (
              <Card className="p-5 border-slate-200 shadow-xl relative overflow-hidden rounded-2xl bg-white mt-2">
                {phase === 'AT_USER' && (
                  <div className="absolute inset-0 bg-emerald-600 flex flex-col items-center justify-center text-white z-20">
                    <CheckCircle2 className="w-12 h-12 mb-3" />
                    <h3 className="font-bold text-2xl tracking-tight mb-1">Unit Arrived!</h3>
                    <p className="text-sm font-medium mb-6">Ambulance is at your location.</p>
                    <Button variant="secondary" className="font-bold text-emerald-700 w-3/4 h-12 rounded-xl" onClick={handleBoardAmbulance}>
                      Patient is Onboard
                    </Button>
                  </div>
                )}
                
                <div className="flex justify-between items-center mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-red-50 border border-red-100 flex items-center justify-center">
                      <Ambulance className="w-6 h-6 text-red-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{analysis?.ambulanceType || 'ICU Ambulance'}</h3>
                      <p className="text-sm text-slate-500 font-medium">Unit # DL-10-AB-1234</p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-red-600">Dispatch En Route to You</span>
                    <span className="text-slate-600">{distance.toFixed(1)} km left</span>
                  </div>
                  <Progress value={progress} className="h-2.5 bg-slate-100 rounded-full [&>div]:bg-red-500 transition-all" />
                </div>
                
                {/* Driver Details Section - Only show when waiting for ambulance */}
                <div className="flex items-center gap-4 mt-5 pt-5 border-t border-slate-100">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Driver" className="w-[3.25rem] h-[3.25rem] rounded-full border-2 border-slate-100 shadow-sm" />
                  <div className="flex-1">
                    <p className="text-sm font-extrabold text-slate-900 tracking-tight">Ramesh Kumar</p>
                    <p className="text-xs font-semibold text-slate-500 mt-0.5 tracking-wide">+91 98765 43210</p>
                  </div>
                  <a href="tel:+919876543210" className="flex shrink-0 outline-none">
                    <Button 
                      size="sm" 
                      className="rounded-full h-10 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold transition-colors shadow-sm shadow-emerald-200"
                    >
                      <Phone className="w-4 h-4 mr-2 fill-current" />
                      Call
                    </Button>
                  </a>
                </div>
              </Card>
            )}

            {(phase === 'TO_HOSPITAL' || phase === 'AT_HOSPITAL') && (
              <Card className="p-5 border-slate-200 shadow-xl relative overflow-hidden rounded-2xl bg-white mt-2">
                 {phase === 'AT_HOSPITAL' && (
                  <div className="absolute inset-0 bg-blue-600 flex flex-col items-center justify-center text-white z-20">
                    <CheckCircle2 className="w-12 h-12 mb-3" />
                    <h3 className="font-bold text-2xl tracking-tight mb-1">Arrived at Hospital</h3>
                    <p className="text-sm font-medium">Finalizing secure hand-off...</p>
                  </div>
                )}
                <div className="flex flex-col mb-4">
                  <div className="flex items-center gap-2 mb-4 bg-emerald-50 border border-emerald-100 p-3 rounded-xl">
                     <span className="relative flex h-3 w-3 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                     <div className="flex-1">
                        <p className="text-sm font-bold text-emerald-700">Global Green Corridor Active</p>
                        <p className="text-[10px] text-emerald-600/70 uppercase tracking-widest font-bold">Traffic Clearing En-route</p>
                     </div>
                     <Navigation className="w-5 h-5 text-emerald-500/50" />
                  </div>

                  <div className="flex justify-between items-center bg-slate-50 border border-slate-200 p-4 rounded-xl">
                    <div>
                      <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-1">Target Location</p>
                      <h4 className="font-bold text-slate-900">{assignedHospital}</h4>
                      <p className="text-sm text-slate-500 font-medium">Dept: {analysis?.department || 'Emergency / Triage'}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-5">
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-emerald-600">Distance to Hospital</span>
                    <span className="text-slate-600">{distance.toFixed(1)} km left</span>
                  </div>
                  <Progress value={progress} className="h-2.5 bg-slate-100 rounded-full [&>div]:bg-emerald-500 transition-all" />
                </div>
                
                <div className="pt-4 border-t border-slate-100">
                   <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">On-Duty Specialists Waiting</p>
                   <div className="flex items-center gap-3 bg-blue-50 border border-blue-100 p-3 rounded-xl">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                         <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=drmukesh&backgroundColor=1e3a8a" alt="Doc" className="w-full h-full rounded-full border border-blue-200" />
                      </div>
                       <div className="flex-1">
                        <p className="text-sm font-bold text-slate-900">Dr. Mukesh Sharma</p>
                        <p className="text-xs text-slate-500">Head of {analysis?.department || 'Cardiology'} • {assignedDoctorExp}+ Yrs Exp.</p>
                      </div>
                      <a href="tel:+918888888888" target="_parent" className="outline-none">
                         <div className="bg-blue-100 hover:bg-blue-200 p-2 rounded-full transition-colors text-blue-600">
                           <Phone className="w-4 h-4 fill-current" />
                         </div>
                      </a>
                   </div>
                </div>
              </Card>
            )}

            <Button className="w-full mt-2 h-14 rounded-xl text-base font-bold bg-white text-red-600 hover:bg-red-50 border border-red-200 shadow-sm" variant="outline" onClick={() => navigate('/')}>
              Abort Emergency Session
            </Button>
            
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
