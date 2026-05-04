import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { HeartPulse, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

const ambulanceIcon = L.divIcon({
  html: '<div class="flex items-center justify-center w-10 h-10 bg-white rounded-full border-2 border-red-500 shadow-xl text-xl">🚑</div>',
  className: '',
  iconSize: [40, 40],
  iconAnchor: [20, 20]
});

export function NearbyAmbulances() {
  const navigate = useNavigate();
  // Center roughly on New Delhi
  const center: [number, number] = [28.6139, 77.2090];
  const [ambulances, setAmbulances] = useState<[number, number][]>([]);

  useEffect(() => {
    // Generate scattered ambulances
    const generated: [number, number][] = [];
    for(let i=0; i<8; i++) {
        generated.push([
            center[0] + (Math.random() - 0.5) * 0.1,
            center[1] + (Math.random() - 0.5) * 0.1
        ]);
    }
    setAmbulances(generated);
  }, []);

  return (
    <div className="h-screen w-full relative">
      <div className="absolute top-4 left-4 z-20 flex gap-4">
        <Button variant="secondary" onClick={() => navigate('/')} className="bg-white text-slate-900 shadow-md font-bold">
           <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </Button>
      </div>
      
      <div className="absolute top-4 right-4 z-20 bg-white p-3 rounded-2xl shadow-xl border border-slate-200">
         <div className="flex items-center gap-2">
             <HeartPulse className="w-5 h-5 text-red-600" />
             <span className="font-bold text-slate-900">Live Available Units: {ambulances.length}</span>
         </div>
      </div>

      <MapContainer 
          center={center} 
          zoom={13} 
          scrollWheelZoom={true} 
          zoomControl={true}
          className="h-full w-full grayscale-[20%]"
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />

          {ambulances.map((pos, idx) => (
             <Marker key={idx} position={pos} icon={ambulanceIcon}>
                <Popup>
                    <div className="font-bold text-slate-900">ICU Unit #{idx+1}</div>
                    <div className="text-xs text-emerald-600 font-bold">Available Now</div>
                </Popup>
             </Marker>
          ))}
        </MapContainer>
    </div>
  );
}
