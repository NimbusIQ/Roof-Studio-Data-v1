import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, CheckCircle2, ShieldCheck, User, Phone, Mail, AlertTriangle, Send } from 'lucide-react';
import { COMPANY_INFO } from '../data/roofingWebsiteData';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

interface InspectionBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCity?: string;
}

export const InspectionBookingModal: React.FC<InspectionBookingModalProps> = ({
  isOpen,
  onClose,
  defaultCity = 'McKinney'
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [city, setCity] = useState(defaultCity);
  const [preferredDate, setPreferredDate] = useState('2026-09-02');
  const [preferredTime, setPreferredTime] = useState('Morning (8:00 AM - 12:00 PM)');
  const [issueType, setIssueType] = useState('Hail / Storm Damage Check');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    // Persist the lead to Firestore `leads` (public create allowed by firestore.rules, read is admin-only).
    try {
      await addDoc(collection(db, 'leads'), {
        source: 'inspection_booking_modal',
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        streetAddress: streetAddress.trim(),
        city: (city || '').trim(),
        preferredDate,
        preferredTime,
        issueType,
        notes: notes.trim(),
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Lead submission failed:', err);
      setSubmitError(`We could not save your request. Please call ${COMPANY_INFO.phone}.`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden text-slate-100 flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-blue-900/70 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-emerald-600 rounded-xl text-white shadow-lg">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-white">Book Free 21-Point Roof Inspection</h3>
              <p className="text-xs text-slate-400">Zero Pressure • 4K Drone Aerial Grid • Same-Day Dispatch</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs sm:text-sm">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 border-2 border-emerald-500 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white">Inspection Request Confirmed!</h4>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you, <strong className="text-white">{name}</strong>. Dustin Moore (Licensed Texas Adjuster #2820344) or our lead master inspector has received your request for <strong className="text-blue-400">{streetAddress}, {city}</strong>.
                </p>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Date & Window:</span>
                  <span className="font-bold text-white">{preferredDate} ({preferredTime})</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-1.5">
                  <span className="text-slate-400">Inspection Scope:</span>
                  <span className="font-bold text-emerald-400">{issueType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Direct Contact:</span>
                  <span className="font-bold text-white">{phone}</span>
                </div>
              </div>

              <div className="p-3 bg-blue-950/40 rounded-xl border border-blue-900/50 text-xs text-slate-300">
                Need immediate emergency storm tarp dispatch? Call directly: <br />
                <a href={`tel:${COMPANY_INFO.phoneClean}`} className="text-blue-400 font-bold text-sm">
                  {COMPANY_INFO.phone}
                </a>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-lg transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
            {submitError && (
              <div className="bg-red-500/10 border border-red-500/40 text-red-300 p-3 rounded-lg text-xs">{submitError}</div>
            )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Full Name *</label>
                  <div className="relative">
                    <User className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Miller"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="tel"
                      required
                      placeholder="(214) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">City / Region *</label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="McKinney">McKinney, TX (HQ)</option>
                    <option value="Frisco">Frisco, TX</option>
                    <option value="Plano">Plano, TX</option>
                    <option value="Prosper">Prosper, TX</option>
                    <option value="Celina">Celina, TX</option>
                    <option value="Allen">Allen, TX</option>
                    <option value="Little Elm">Little Elm, TX</option>
                    <option value="Anna">Anna, TX</option>
                    <option value="Melissa">Melissa, TX</option>
                    <option value="Fairview">Fairview, TX</option>
                    <option value="Other DFW">Other North Texas City</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Property Street Address *</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  <input
                    type="text"
                    required
                    placeholder="1234 Stonebridge Dr"
                    value={streetAddress}
                    onChange={(e) => setStreetAddress(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">Preferred Time Window</label>
                  <select
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Morning (8:00 AM - 12:00 PM)">Morning (8:00 AM - 12:00 PM)</option>
                    <option value="Early Afternoon (12:00 PM - 3:00 PM)">Early Afternoon (12:00 PM - 3:00 PM)</option>
                    <option value="Late Afternoon (3:00 PM - 6:00 PM)">Late Afternoon (3:00 PM - 6:00 PM)</option>
                    <option value="Emergency (Immediate Dispatch)">Emergency (Immediate Dispatch)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Primary Inspection Reason</label>
                <select
                  value={issueType}
                  onChange={(e) => setIssueType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="Hail / Storm Damage Check">Hail / Severe Storm Damage Check</option>
                  <option value="Active Roof Leak / Water Stain">Active Roof Leak / Ceiling Stain</option>
                  <option value="Insurance Claim Denied / Spot Repair Dispute">Insurance Claim Dispute / Adjuster Meeting</option>
                  <option value="Aging Roof Replacement (15+ Years)">Aging Roof Replacement Estimate</option>
                  <option value="Class 4 Impact Shingle Insurance Upgrade">Class 4 Impact Shingle Upgrade</option>
                  <option value="Commercial TPO / Flat Roof Inspection">Commercial TPO / Flat Roof</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Additional Notes (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="e.g. HOA approval needed, 2-story home, leak near chimney..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 resize-none"
                />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-start space-x-2.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>
                  <strong>100% Free & No Obligation:</strong> Includes a complete 4K Drone Aerial Scan, attic inspection for moisture, gutter check, and written report signed by a Licensed Texas Adjuster.
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold rounded-xl text-xs sm:text-sm shadow-xl shadow-emerald-500/20 flex items-center justify-center space-x-2 transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <span>Securing Inspection Slot...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Confirm Free Inspection Request</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
