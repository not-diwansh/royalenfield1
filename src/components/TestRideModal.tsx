import React, { useState } from 'react';
import { X, CheckCircle2, Shield, Calendar, MapPin, User, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { TestRideBooking } from '../types';
import { hunterColorways } from '../data/hunterData';

interface TestRideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TestRideModal: React.FC<TestRideModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<TestRideBooking>({
    fullName: '',
    email: '',
    phone: '',
    city: 'Royal Enfield Flagship Experience Hub',
    preferredDate: '',
    colorPreference: 'Rebel Red',
    timeSlot: '11:00 AM - Morning Slot',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/95 backdrop-blur-2xl animate-fade-in overflow-y-auto text-left">
      <div className="relative w-full max-w-xl glass-card rounded-3xl p-8 sm:p-10 border border-white/20 shadow-2xl my-8 text-left bg-black/90">
        
        {/* Close Button */}
        <button
          onClick={() => {
            setSubmitted(false);
            onClose();
          }}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-5 text-left">
              <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                <Shield className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h3 className="font-cinzel text-2xl text-white font-bold uppercase tracking-wider text-left">
                  BOOK PRIVATE TEST RIDE
                </h3>
                <p className="font-cinzel text-xs text-[#A0A0A0] uppercase tracking-widest mt-0.5 text-left">
                  Royal Enfield Hunter 350 • Flagship Experience
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 font-sans text-xs text-left">
              
              <div className="text-left">
                <label className="block font-cinzel text-[#A0A0A0] font-bold uppercase tracking-widest mb-1.5 text-left">
                  FULL NAME
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Julian Croft"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-white/5 border border-white/15 rounded-full pl-11 pr-4 py-3.5 text-xs text-white placeholder-white/30 focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="text-left">
                  <label className="block font-cinzel text-[#A0A0A0] font-bold uppercase tracking-widest mb-1.5 text-left">
                    EMAIL ADDRESS
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="julian@street.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-full pl-11 pr-4 py-3.5 text-xs text-white placeholder-white/30 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <label className="block font-cinzel text-[#A0A0A0] font-bold uppercase tracking-widest mb-1.5 text-left">
                    PHONE NUMBER
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-full pl-11 pr-4 py-3.5 text-xs text-white placeholder-white/30 focus:border-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="text-left">
                <label className="block font-cinzel text-[#A0A0A0] font-bold uppercase tracking-widest mb-1.5 text-left">
                  FLAGSHIP STORE LOCATION
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-black border border-white/15 rounded-full pl-11 pr-4 py-3.5 text-xs text-white focus:border-white focus:outline-none appearance-none"
                  >
                    <option value="Royal Enfield London Flagship Garage">Royal Enfield London Flagship Garage</option>
                    <option value="Royal Enfield Los Angeles Experience Center">Royal Enfield Los Angeles Experience Center</option>
                    <option value="Royal Enfield Tokyo Roadster Garage">Royal Enfield Tokyo Roadster Garage</option>
                    <option value="Royal Enfield New Delhi Heritage Hub">Royal Enfield New Delhi Heritage Hub</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div className="text-left">
                  <label className="block font-cinzel text-[#A0A0A0] font-bold uppercase tracking-widest mb-1.5 text-left">
                    PREFERRED DATE
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      required
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-white/5 border border-white/15 rounded-full pl-11 pr-4 py-3.5 text-xs text-white focus:border-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="text-left">
                  <label className="block font-cinzel text-[#A0A0A0] font-bold uppercase tracking-widest mb-1.5 text-left">
                    PREFERRED COLORWAY
                  </label>
                  <select
                    value={formData.colorPreference}
                    onChange={(e) => setFormData({ ...formData, colorPreference: e.target.value })}
                    className="w-full bg-black border border-white/15 rounded-full px-5 py-3.5 text-xs text-white focus:border-white focus:outline-none appearance-none"
                  >
                    {hunterColorways.map((col) => (
                      <option key={col.id} value={col.name}>
                        {col.name} ({col.series})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-4 text-left">
                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 backdrop-blur-md font-cinzel text-xs font-extrabold uppercase tracking-[0.2em] transition-all cursor-pointer flex items-center justify-center gap-2 group"
                >
                  <span>CONFIRM TEST RIDE RESERVATION</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>

            </form>
          </>
        ) : (
          <div className="text-left py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-white/10 border-2 border-white flex items-center justify-start px-4 text-white">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-cinzel text-2xl text-white font-bold uppercase tracking-wider text-left">
              TEST RIDE CONFIRMED
            </h3>
            <p className="font-sans text-xs text-[#A0A0A0] max-w-md text-left leading-relaxed">
              Thank you, <strong className="text-white">{formData.fullName}</strong>. A Royal Enfield Specialist will contact you at <span className="text-white font-semibold">{formData.email}</span> to confirm your test ride appointment for {formData.colorPreference} at {formData.city}.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-cinzel text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
            >
              RETURN TO LANDING PAGE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
