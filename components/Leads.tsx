import React, { useState, useEffect } from 'react';
import { UserProfile, Lead } from '../types';
import { api } from '../services/mockApi';
import { useLanguage } from '../contexts/LanguageContext';

interface LeadsProps {
  user: UserProfile;
}

export const Leads: React.FC<LeadsProps> = ({ user }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'table' | 'capture'>('table');
  const [myLeads, setMyLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  
  // Capture Form State
  const [captureName, setCaptureName] = useState('');
  const [captureEmail, setCaptureEmail] = useState('');
  const [capturePhone, setCapturePhone] = useState('');
  const [referralInput, setReferralInput] = useState('admin01'); // Simulating URL param
  const [captureStatus, setCaptureStatus] = useState<'idle'|'success'|'error'>('idle');

  useEffect(() => {
    if (activeTab === 'table') {
      loadLeads();
    }
  }, [activeTab]);

  const loadLeads = async () => {
    setIsLoading(true);
    const data = await api.leads.getByUser(user.id);
    setMyLeads(data);
    setIsLoading(false);
  };

  const handleCaptureSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCaptureStatus('idle');
    try {
      await api.leads.create({
        name: captureName,
        email: captureEmail,
        phone: capturePhone,
        status: 'New'
      }, referralInput);
      setCaptureStatus('success');
      setCaptureName('');
      setCaptureEmail('');
      setCapturePhone('');
    } catch (err) {
      setCaptureStatus('error');
    }
  };

  const StatusBadge = ({ status }: { status: string }) => (
    <span className={`px-2 py-1 rounded text-xs font-semibold
      ${status === 'New' ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300' :
        status === 'Converted' ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300' : 
        'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'}`}>
      {status}
    </span>
  );

  return (
    <div className="space-y-6">
      <div className="flex space-x-4 border-b border-gray-200 dark:border-gray-800 pb-2 transition-colors overflow-x-auto">
        <button
          onClick={() => setActiveTab('table')}
          className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${activeTab === 'table' ? 'text-cyan-600 dark:text-cyan-400 border-b-2 border-cyan-600 dark:border-cyan-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
        >
          {t.leads.tabTable}
        </button>
        <button
          onClick={() => setActiveTab('capture')}
          className={`pb-2 px-4 font-medium transition-colors whitespace-nowrap ${activeTab === 'capture' ? 'text-cyan-600 dark:text-cyan-400 border-b-2 border-cyan-600 dark:border-cyan-400' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'}`}
        >
          {t.leads.tabCapture}
        </button>
      </div>

      {activeTab === 'table' ? (
        <>
          {/* Desktop/Tablet Table View */}
          <div className="hidden md:block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden shadow-sm dark:shadow-none transition-colors">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 dark:bg-gray-950 text-gray-500 dark:text-gray-400 text-xs uppercase tracking-wider transition-colors">
                  <tr>
                    <th className="p-4 font-semibold">{t.leads.table.name}</th>
                    <th className="p-4 font-semibold">{t.leads.table.email}</th>
                    <th className="p-4 font-semibold">{t.leads.table.phone}</th>
                    <th className="p-4 font-semibold">{t.leads.table.date}</th>
                    <th className="p-4 font-semibold">{t.leads.table.status}</th>
                    <th className="p-4 font-semibold text-right">{t.leads.table.actions}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                  {isLoading ? (
                    <tr><td colSpan={6} className="p-4 text-center text-gray-500">{t.leads.table.loading}</td></tr>
                  ) : myLeads.length === 0 ? (
                    <tr><td colSpan={6} className="p-4 text-center text-gray-500">{t.leads.table.empty}</td></tr>
                  ) : (
                    myLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                        <td className="p-4 text-gray-900 dark:text-white font-medium">{lead.name}</td>
                        <td className="p-4 text-gray-600 dark:text-gray-400">{lead.email}</td>
                        <td className="p-4 text-gray-600 dark:text-gray-400">{lead.phone}</td>
                        <td className="p-4 text-gray-600 dark:text-gray-400">{new Date(lead.created_at).toLocaleDateString()}</td>
                        <td className="p-4">
                          <StatusBadge status={lead.status} />
                        </td>
                        <td className="p-4 text-right">
                          <button className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 text-sm font-medium">{t.leads.table.details}</button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {isLoading ? (
               <p className="text-center text-gray-500">{t.leads.table.loading}</p>
            ) : myLeads.length === 0 ? (
               <p className="text-center text-gray-500">{t.leads.table.empty}</p>
            ) : (
               myLeads.map((lead) => (
                 <div key={lead.id} className="bg-white dark:bg-gray-900 p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm transition-colors">
                    <div className="flex justify-between items-start mb-3">
                       <h3 className="text-lg font-bold text-gray-900 dark:text-white">{lead.name}</h3>
                       <StatusBadge status={lead.status} />
                    </div>
                    <div className="space-y-2 text-sm">
                       <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                          <span className="truncate">{lead.email}</span>
                       </div>
                       <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                          <span>{lead.phone}</span>
                       </div>
                       <div className="flex items-center gap-2 text-gray-500 dark:text-gray-500 text-xs mt-2">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
                          <span>{new Date(lead.created_at).toLocaleDateString()}</span>
                       </div>
                    </div>
                    <div className="mt-4 pt-3 border-t border-gray-100 dark:border-gray-800 flex justify-end">
                       <button className="text-cyan-600 dark:text-cyan-400 font-medium text-sm hover:underline">{t.leads.table.details} &rarr;</button>
                    </div>
                 </div>
               ))
            )}
          </div>
        </>
      ) : (
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 p-6 md:p-8 rounded-xl border border-gray-200 dark:border-gray-800 dark:shadow-glow shadow-md transition-colors">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t.leads.capture.title}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-6">
            {t.leads.capture.desc}
          </p>

          <form onSubmit={handleCaptureSubmit} className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-950 rounded border border-gray-200 dark:border-gray-800 mb-4 transition-colors">
               <label className="text-xs text-gray-500 uppercase">{t.leads.capture.simLabel}</label>
               <input 
                 type="text" 
                 value={referralInput}
                 onChange={e => setReferralInput(e.target.value)}
                 className="w-full bg-transparent text-cyan-600 dark:text-cyan-400 font-mono text-sm outline-none mt-1"
               />
               <p className="text-xs text-gray-500 dark:text-gray-600 mt-1">{t.leads.capture.simHint}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder={t.leads.capture.phName}
                required
                value={captureName}
                onChange={e => setCaptureName(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded p-3 text-gray-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
              />
              <input
                type="text"
                placeholder={t.leads.capture.phPhone}
                required
                value={capturePhone}
                onChange={e => setCapturePhone(e.target.value)}
                className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded p-3 text-gray-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
              />
            </div>
            <input
              type="email"
              placeholder={t.leads.capture.phEmail}
              required
              value={captureEmail}
              onChange={e => setCaptureEmail(e.target.value)}
              className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded p-3 text-gray-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
            />
            
            <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 rounded shadow-lg transition-all">
              {t.leads.capture.submit}
            </button>

            {captureStatus === 'success' && (
               <div className="p-3 bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 rounded text-center">
                 {t.leads.capture.success}
               </div>
            )}
            {captureStatus === 'error' && (
               <div className="p-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded text-center">
                 {t.leads.capture.error}
               </div>
            )}
          </form>
        </div>
      )}
    </div>
  );
};