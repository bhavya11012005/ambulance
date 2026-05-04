import { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mic, Send, StopCircle, HeartPulse, Loader2, MapPin, MessageSquare, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { analyzeEmergency } from '@/lib/gemini';

// Add type for SpeechRecognition Window
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export function EmergencyInput() {
  const navigate = useNavigate();
  const locationState = useLocation().state as { fromSmsLink?: boolean };
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [location, setLocation] = useState<{lat: number, lng: number, text: string}>({
    lat: 28.6139,
    lng: 77.2090,
    text: 'Detecting location...'
  });
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    // Attempt to get location
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          text: `Lat: ${pos.coords.latitude.toFixed(4)}, Lng: ${pos.coords.longitude.toFixed(4)}`
        }),
        () => setLocation({ lat: 28.6139, lng: 77.2090, text: 'Defaulting to Central City Hospital' })
      );
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event: any) => {
        let currentTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          currentTranscript += event.results[i][0].transcript;
        }
        setTranscript(currentTranscript);
      };
    }
    
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const toggleRecording = () => {
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    } else {
      if (!recognitionRef.current) {
        alert('Speech recognition is not supported in this browser. Please type your emergency.');
        return;
      }
      setTranscript('');
      recognitionRef.current.start();
      setIsRecording(true);
    }
  };

  const handleAnalyze = async () => {
    if (!transcript.trim()) return;
    
    if (isRecording) {
      recognitionRef.current?.stop();
      setIsRecording(false);
    }

    setIsAnalyzing(true);
    const result = await analyzeEmergency(transcript);
    setAnalysisResult(result);
    setIsAnalyzing(false);

    // Auto navigate to tracking map shortly after analysis
    setTimeout(() => {
      navigate('/tracking', { state: { analysis: result, location } });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      
      {/* Background Logo */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] z-0">
        <HeartPulse className="w-[120vh] h-[120vh] text-red-500" />
      </div>

      <div className="w-full max-w-md">
        
        {locationState?.fromSmsLink && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-4">
            <Card className="bg-red-50 border-red-200 p-3 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <p className="text-sm text-red-800">You arrived via the emergency SMS link. Your location is being securely shared with dispatch.</p>
            </Card>
          </motion.div>
        )}

        <div className="mb-6 flex items-center justify-between px-1">
          <div className="flex items-center gap-2 text-slate-900">
            <div className="w-10 h-10 rounded-full bg-red-100 border border-red-200 flex items-center justify-center">
              <HeartPulse className="w-5 h-5 text-red-600" />
            </div>
            <h2 className="font-bold text-xl tracking-tight">AI Triage</h2>
          </div>
          <Badge variant="outline" className="text-emerald-700 bg-emerald-50 border-emerald-200 gap-1.5 rounded-full px-3 py-1 font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-[pulse_1s_infinite]" />
            Live
          </Badge>
        </div>

        <Card className="border-slate-200 bg-white shadow-xl shadow-slate-200/50 overflow-hidden rounded-2xl">
          <div className="bg-slate-50 p-3.5 flex items-center gap-2.5 text-xs text-slate-600 border-b border-slate-200">
            <MapPin className="w-4 h-4 text-blue-600" />
            <span className="truncate font-medium">{location.text}</span>
          </div>
          
          <div className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-4 h-4 text-slate-500" />
              <p className="text-sm font-bold text-slate-800">Describe the emergency:</p>
            </div>
            <div className="relative">
              <textarea
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Press the mic and say: 'My father is having chest pains...' or type here."
                className="w-full h-36 p-4 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-400 resize-none text-slate-900 placeholder:text-slate-400 text-sm shadow-inner transition-all"
              />
              
              {isRecording && (
                <div className="absolute top-3 right-3 flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-full border border-red-200 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-[pulse_0.5s_infinite]" />
                  Listening...
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-5">
              <Button 
                onClick={toggleRecording} 
                variant={isRecording ? "destructive" : "outline"}
                className={`flex-1 h-12 rounded-xl transition-all font-bold ${isRecording ? 'shadow-[0_0_20px_rgba(239,68,68,0.2)] bg-red-600 hover:bg-red-700' : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-slate-900'}`}
              >
                {isRecording ? <StopCircle className="w-5 h-5 mr-2" /> : <Mic className="w-5 h-5 mr-2 text-red-600" />}
                {isRecording ? 'Stop Recording' : 'Use Voice'}
              </Button>
              <Button 
                onClick={handleAnalyze} 
                disabled={!transcript.trim() || isAnalyzing}
                className="flex-1 h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all disabled:opacity-50 border-none shadow-[0_0_15px_rgba(37,99,235,0.2)]"
              >
                {isAnalyzing ? <Loader2 className="w-5 h-5 mr-2 animate-spin text-white/70" /> : <Send className="w-5 h-5 mr-2" />}
                {isAnalyzing ? 'Analyzing...' : 'Send to AI'}
              </Button>
            </div>
          </div>
        </Card>

        <AnimatePresence>
          {analysisResult && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: 10 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-6"
            >
              <Card className="p-5 border border-emerald-200 bg-white shadow-[0_0_30px_rgba(16,185,129,0.1)] rounded-2xl relative overflow-hidden">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-100 rounded-full blur-3xl pointer-events-none" />
                <h3 className="text-sm font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3 flex items-center gap-2">
                  <HeartPulse className="w-4 h-4 text-emerald-600" />
                  AI Dispatch Assignment
                </h3>
                <div className="space-y-4 text-sm relative z-10">
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 font-bold tracking-wide text-xs uppercase">Unit Allocated</span>
                    <Badge variant="secondary" className="font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">{analysisResult.ambulanceType}</Badge>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 font-bold tracking-wide text-xs uppercase">Severity Level</span>
                    <Badge variant={analysisResult.severity === 'Critical' ? 'destructive' : 'default'} className="font-bold shadow-sm">
                      {analysisResult.severity}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="text-slate-500 font-bold tracking-wide text-xs uppercase">Target Dept</span>
                    <span className="font-bold text-slate-800">{analysisResult.department}</span>
                  </div>
                  <div className="pt-2">
                    <span className="text-slate-500 block mb-2 text-xs uppercase tracking-widest font-bold">Clinical Summary</span>
                    <p className="text-slate-700 leading-relaxed font-medium bg-white p-4 rounded-xl border border-slate-200">{analysisResult.summary}</p>
                  </div>
                </div>
                
                <div className="mt-5 pt-4 border-t border-slate-200 flex items-center justify-center text-xs font-bold text-emerald-700 bg-emerald-50 -mx-5 -mb-5 py-4">
                  <span className="relative flex h-3 w-3 mr-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-600"></span>
                  </span>
                  Initiating Live Tracking...
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
