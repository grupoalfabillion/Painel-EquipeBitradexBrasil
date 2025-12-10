import React, { useState } from 'react';
import { UserProfile } from '../types';
import { api } from '../services/mockApi';
import { useLanguage } from '../contexts/LanguageContext';

interface ProfileProps {
  user: UserProfile;
}

export const Profile: React.FC<ProfileProps> = ({ user }) => {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState(user.full_name);
  const [phone, setPhone] = useState(user.phone_number || '');
  const [isSaving, setIsSaving] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await api.auth.updateProfile(user.id, { full_name: fullName, phone_number: phone });
    setIsSaving(false);
    setMsg(t.profile.success);
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-8 shadow-sm dark:shadow-none transition-colors">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">{t.profile.title}</h2>
      
      <form onSubmit={handleSave} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{t.profile.emailLabel}</label>
          <input 
            type="text" 
            disabled 
            value={user.email} 
            className="w-full bg-gray-100 dark:bg-gray-950 border border-gray-300 dark:border-gray-800 rounded px-4 py-3 text-gray-500 cursor-not-allowed transition-colors"
          />
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{t.profile.nameLabel}</label>
           <input 
             type="text" 
             value={fullName}
             onChange={e => setFullName(e.target.value)}
             className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded px-4 py-3 text-gray-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
           />
        </div>

        <div>
           <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{t.profile.phoneLabel}</label>
           <input 
             type="text" 
             value={phone}
             onChange={e => setPhone(e.target.value)}
             className="w-full bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded px-4 py-3 text-gray-900 dark:text-white focus:border-cyan-500 outline-none transition-colors"
           />
        </div>

        <button 
          type="submit" 
          disabled={isSaving}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded transition-colors shadow-sm"
        >
          {isSaving ? t.profile.saving : t.profile.saveBtn}
        </button>

        {msg && <p className="text-green-600 dark:text-green-400 text-sm mt-2">{msg}</p>}
      </form>
    </div>
  );
};