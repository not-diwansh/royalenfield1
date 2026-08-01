import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, X, Flame, Zap, Gauge, Play, Square, Sparkles } from 'lucide-react';

interface ExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTestRide: () => void;
}

export const ExperienceModal: React.FC<ExperienceModalProps> = ({
  isOpen,
  onClose,
  onOpenTestRide,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [rpm, setRpm] = useState(1400);
  const [isRevving, setIsRevving] = useState(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const subOscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const startSound = () => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      }

      if (audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume();
      }

      if (oscRef.current) oscRef.current.stop();
      if (subOscRef.current) subOscRef.current.stop();

      const ctx = audioCtxRef.current;
      const osc = ctx.createOscillator();
      const subOsc = ctx.createOscillator();
      const gain = ctx.createGain();

      // Sawtooth + Triangle gives rich low-frequency Royal Enfield single-cylinder thump
      osc.type = 'sawtooth';
      subOsc.type = 'triangle';

      // Map RPM (1200 - 6500) to frequency (40Hz - 220Hz)
      const freq = (rpm / 6500) * 180 + 35;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      subOsc.frequency.setValueAtTime(freq / 2, ctx.currentTime);

      gain.gain.setValueAtTime(0.2, ctx.currentTime);

      osc.connect(gain);
      subOsc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      subOsc.start();

      oscRef.current = osc;
      subOscRef.current = subOsc;
      gainRef.current = gain;

      setIsPlaying(true);
    } catch (err) {
      console.error('Audio init error:', err);
    }
  };

  const stopSound = () => {
    if (oscRef.current) {
      try {
        oscRef.current.stop();
      } catch (e) {}
      oscRef.current = null;
    }
    if (subOscRef.current) {
      try {
        subOscRef.current.stop();
      } catch (e) {}
      subOscRef.current = null;
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    if (isPlaying && oscRef.current && subOscRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      const freq = (rpm / 6500) * 180 + 35;
      oscRef.current.frequency.setTargetAtTime(freq, ctx.currentTime, 0.05);
      subOscRef.current.frequency.setTargetAtTime(freq / 2, ctx.currentTime, 0.05);
    }
  }, [rpm, isPlaying]);

  const triggerRev = () => {
    if (!isPlaying) startSound();
    setIsRevving(true);
    setRpm(5800);

    setTimeout(() => {
      setRpm(2200);
      setIsRevving(false);
    }, 1400);
  };

  useEffect(() => {
    return () => {
      stopSound();
    };
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl animate-fade-in text-left">
      <div className="relative w-full max-w-2xl glass-card rounded-3xl p-8 sm:p-10 border border-white/20 shadow-2xl overflow-hidden text-left bg-black/90">
        
        {/* Close button */}
        <button
          onClick={() => {
            stopSound();
            onClose();
          }}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-5 text-left">
          <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
            <Volume2 className="w-6 h-6" />
          </div>
          <div className="text-left">
            <h3 className="font-cinzel text-2xl text-white font-bold uppercase tracking-wider text-left">
              EXHAUST SOUND SIMULATOR
            </h3>
            <p className="font-cinzel text-xs text-[#A0A0A0] uppercase tracking-widest mt-0.5 text-left">
              J-Series 349cc Counterbalanced Single-Cylinder Thump
            </p>
          </div>
        </div>

        {/* Tachometer Display - Left Aligned */}
        <div className="bg-black/80 p-8 border border-white/15 rounded-2xl flex flex-col items-start justify-start relative mb-8 text-left">
          <div className="flex items-center gap-2 mb-2 text-xs font-cinzel text-[#A0A0A0] tracking-widest uppercase">
            <Gauge className="w-4 h-4 text-white/80" />
            <span>ENGINE TACHOMETER</span>
          </div>

          <div className="font-cinzel text-6xl sm:text-7xl font-black text-white tracking-tight my-1 text-left">
            {rpm.toLocaleString()}{' '}
            <span className="text-xl font-bold text-white/80">RPM</span>
          </div>

          {/* Gauge Bar */}
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mt-6 p-0.5 border border-white/20 relative">
            <div
              className="h-full rounded-full transition-all duration-300 bg-white"
              style={{ width: `${(rpm / 6500) * 100}%` }}
            />
          </div>

          {/* RPM Slider */}
          <div className="w-full mt-6 space-y-2 text-left">
            <div className="flex items-center justify-between text-[11px] font-cinzel text-[#A0A0A0]">
              <span>IDLE (1,200)</span>
              <span>MID (3,500)</span>
              <span className="text-white font-bold">REDLINE (6,500)</span>
            </div>
            <input
              type="range"
              min="1200"
              max="6500"
              step="50"
              value={rpm}
              onChange={(e) => {
                setRpm(Number(e.target.value));
                if (!isPlaying) startSound();
              }}
              className="w-full accent-white h-2 bg-white/20 rounded-full cursor-pointer"
            />
          </div>
        </div>

        {/* Translucent Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-start gap-4 pt-2">
          <button
            onClick={() => (isPlaying ? stopSound() : startSound())}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-cinzel text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            {isPlaying ? (
              <>
                <Square className="w-4 h-4 text-white" />
                <span>MUTE ENGINE</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>START ENGINE IGNITION</span>
              </>
            )}
          </button>

          <button
            onClick={triggerRev}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-cinzel text-xs font-bold uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Flame className="w-4 h-4 text-white" />
            <span>REV THROTTLE (5.8K RPM)</span>
          </button>
        </div>

      </div>
    </div>
  );
};
