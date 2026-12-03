import React, { useState } from 'react';
import { HailStrikeRecord, INITIAL_HAIL_STRIKES } from '../data/stormData';
import { Search, Shield, Phone, FileText, CheckCircle2, ChevronRight } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

interface HailDatabaseViewProps {
  onSelectAddress: (record: HailStrikeRecord) => void;
}

export const HailDatabaseView: React.FC<HailDatabaseViewProps> = ({ onSelectAddress }) => {
  const [search, setSearch] = useState('');
  const [minHailSize, setMinHailSize] = useState<number>(0);
  const [cityFilter, setCityFilter] = useState<string>('All');
  const [selectedRecord, setSelectedRecord] = useState<HailStrikeRecord | null>(INITIAL_HAIL_STRIKES[0]);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadError, setLeadError] = useState<string | null>(null);

  const filtered = INITIAL_HAIL_STRIKES.filter((item) => {
    const matchesSearch =
      item.address.toLowerCase().includes(search.toLowerCase()) ||
      item.city.toLowerCase().includes(search.toLowerCase()) ||
      item.zipCode.includes(search);
    const matchesSize = item.hailSizeInches >= minHailSize;
    const matchesCity = cityFilter === 'All' || item.city === cityFilter;
    return matchesSearch && matchesSize && matchesCity;
  });

  const handleBookInspection = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError(null);
    try {
      // Persist the lead instead of faking success.
      await addDoc(collection(db, 'leads'), {
        source: 'hail_database_view',
        name: leadName.trim(),
        phone: leadPhone.trim(),
        streetAddress: selectedRecord?.address || '',
        city: selectedRecord?.city || '',
        zipCode: selectedRecord?.zipCode || '',
        status: 'new',
        createdAt: serverTimestamp(),
      });
      setLeadName('');
      setLeadPhone('');
      setBookingSuccess(true);
      setTimeout(() => setBookingSuccess(false), 5000);
    } catch (err) {
      console.error('Lead submission failed:', err);
      setLeadError('Could not save your request. Please call (214) 612-6696.');
    }
  };

  return (
    <div className="w-full space-y-6 text-slate-100">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs text-blue-400 font-bold uppercase tracking-wider mb-1">
            <Shield className="w-4 h-4 text-blue-400" />
            <span>Sovereign Hail Strike Database</span>
          </div>
          <h1 className="text-2xl font-bold text-white">North Texas Hail Damage Impact Registry</h1>
          <p className="text-xs text-slate-400 max-w-2xl mt-1">
            Verified radar reflectivity, GPS hail size measurements, and insurance claim vulnerability ratings across Collin & Denton Counties.
          </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center space-x-4 shrink-0">
          <div className="w-10 h-10 rounded-full bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400 font-bold text-lg">
            DM
          </div>
          <div>
            <div className="text-xs font-bold text-white">Dustin Moore</div>
            <div className="text-[11px] text-slate-400">Licensed Texas Adjuster #2820344</div>
            <div className="text-xs font-bold text-emerald-400 mt-0.5">📞 (214) 612-6696</div>
          </div>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search address, city, or zip code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* City Filter */}
        <select
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value="All">All DFW Cities</option>
          <option value="McKinney">McKinney</option>
          <option value="Frisco">Frisco</option>
          <option value="Plano">Plano</option>
          <option value="Allen">Allen</option>
          <option value="Prosper">Prosper</option>
          <option value="Celina">Celina</option>
        </select>

        {/* Minimum Hail Size */}
        <select
          value={minHailSize}
          onChange={(e) => setMinHailSize(Number(e.target.value))}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-blue-500"
        >
          <option value={0}>All Hail Sizes</option>
          <option value={1.0}>≥ 1.0&quot; (Quarter Size)</option>
          <option value={1.75}>≥ 1.75&quot; (Golf Ball)</option>
          <option value={2.0}>≥ 2.0&quot; (Hen Egg)</option>
          <option value={2.5}>≥ 2.5&quot; (Tennis Ball)</option>
        </select>
      </div>

      {/* Main Grid: Table + Detail Inspector Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Table */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
          <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
            <span className="font-bold text-xs text-white uppercase tracking-wider">
              Hail Strike Records ({filtered.length})
            </span>
            <span className="text-[11px] text-slate-400">Click record to view claims inspection details</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-800">
                <tr>
                  <th className="p-3">Address / City</th>
                  <th className="p-3">Hail Size</th>
                  <th className="p-3">Strike Time</th>
                  <th className="p-3">Risk Level</th>
                  <th className="p-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => {
                      setSelectedRecord(item);
                      onSelectAddress(item);
                    }}
                    className={`hover:bg-slate-800/80 cursor-pointer transition-colors ${
                      selectedRecord?.id === item.id ? 'bg-blue-950/40 border-l-4 border-blue-500' : ''
                    }`}
                  >
                    <td className="p-3">
                      <div className="font-bold text-white">{item.address}</div>
                      <div className="text-[10px] text-slate-400">
                        {item.city}, TX {item.zipCode}
                      </div>
                    </td>
                    <td className="p-3">
                      <span
                        className={`inline-block font-black px-2 py-0.5 rounded text-xs ${
                          item.hailSizeInches >= 2.5
                            ? 'bg-purple-600 text-white'
                            : item.hailSizeInches >= 2.0
                            ? 'bg-red-600 text-white'
                            : item.hailSizeInches >= 1.75
                            ? 'bg-orange-500 text-white'
                            : 'bg-amber-500 text-black'
                        }`}
                      >
                        {item.hailSizeInches}&quot;
                      </span>
                    </td>
                    <td className="p-3 text-slate-400 font-mono text-[11px]">{item.time}</td>
                    <td className="p-3">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          item.riskLevel === 'Extreme'
                            ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                            : item.riskLevel === 'Severe'
                            ? 'bg-red-500/20 text-red-300 border border-red-500/30'
                            : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                        }`}
                      >
                        {item.riskLevel}
                      </span>
                    </td>
                    <td className="p-3">
                      <ChevronRight className="w-4 h-4 text-slate-500" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right 1 Col: Detail & Inspection Form Panel */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5 flex flex-col justify-between">
          {selectedRecord ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
                  Impact Assessment Card
                </span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold px-2 py-0.5 rounded-full">
                  Verified Radar Strike
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white">{selectedRecord.address}</h3>
                <p className="text-xs text-slate-400">
                  {selectedRecord.city}, TX {selectedRecord.zipCode}
                </p>
                <div className="text-[10px] text-slate-500 font-mono mt-1">GPS: {selectedRecord.gps}</div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-950 p-3 rounded-xl border border-slate-800">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Recorded Ice Size</span>
                  <span className="font-bold text-amber-400 text-sm">{selectedRecord.hailSizeInches}&quot; Diameter</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Radar Reflectivity</span>
                  <span className="font-semibold text-slate-200">{selectedRecord.radarIntensity}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Roof Vulnerability</span>
                  <span className="font-semibold text-red-400">{selectedRecord.roofExposure}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Claim Zone</span>
                  <span className="font-semibold text-emerald-400">{selectedRecord.claimZone.split(' ')[0]}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 leading-relaxed">
                {selectedRecord.notes}
              </p>

              {/* Instant Adjuster Inspection Request */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
                <h4 className="font-bold text-xs text-white flex items-center space-x-1.5">
                  <FileText className="w-4 h-4 text-blue-400" />
                  <span>Request Free Adjuster Inspection</span>
                </h4>

                {bookingSuccess ? (
                  <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 p-3 rounded-lg text-xs flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Inspection request submitted to Dustin Moore (#2820344). We will contact you shortly!</span>
                  </div>
                ) : (
                  <form onSubmit={handleBookInspection} className="space-y-2 text-xs">
                    {leadError && <div className="text-red-300 text-[11px]">{leadError}</div>}
                    <input
                      type="text"
                      required
                      value={leadName}
                      onChange={(e) => setLeadName(e.target.value)}
                      placeholder="Homeowner Name"
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <input
                      type="tel"
                      required
                      value={leadPhone}
                      onChange={(e) => setLeadPhone(e.target.value)}
                      placeholder="Phone Number e.g. (214) 612-6696"
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-1.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                    />
                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 rounded-lg text-xs transition-colors shadow-lg flex items-center justify-center space-x-2"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Book Free Roof & Insurance Inspection</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-slate-500 py-12 text-xs">Select a record from the list to view details</div>
          )}
        </div>
      </div>
    </div>
  );
};
