import React, { useEffect, useState } from 'react';
import { UserProfile, Lead } from '../types';
import { api } from '../services/mockApi';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  user: UserProfile;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const { t } = useLanguage();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await api.leads.getByUser(user.id);
        setLeads(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, [user.id]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
           <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white transition-colors">{t.dashboard.welcome}, <br className="md:hidden"/>{user.full_name}</h1>
           <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm md:text-base">{t.dashboard.personalId}: <span className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">{user.referral_id}</span></p>
        </div>
        <div className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full border border-gray-200 dark:border-cyan-500/30 text-cyan-600 dark:text-cyan-400 text-sm font-semibold dark:shadow-glow shadow-sm transition-colors self-start md:self-auto">
          {t.dashboard.status}: {user.access_status.toUpperCase()}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl hover:border-cyan-400 dark:hover:border-cyan-500/50 transition-colors group shadow-sm dark:shadow-none">
          <h3 className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">{t.dashboard.stats.totalLeads}</h3>
          <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
            {isLoading ? '...' : leads.length}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl hover:border-cyan-400 dark:hover:border-cyan-500/50 transition-colors group shadow-sm dark:shadow-none">
          <h3 className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">{t.dashboard.stats.conversion}</h3>
          <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
            {isLoading ? '...' : '12.5%'}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-6 rounded-xl hover:border-cyan-400 dark:hover:border-cyan-500/50 transition-colors group shadow-sm dark:shadow-none">
          <h3 className="text-gray-500 dark:text-gray-400 text-xs md:text-sm font-medium uppercase tracking-wider">{t.dashboard.stats.commissions}</h3>
          <p className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mt-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
            $1,240.00
          </p>
        </div>
      </div>

      {/* Recent Activity Mock */}
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm dark:shadow-none transition-colors">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">{t.dashboard.activity.title}</h3>
        <div className="space-y-4">
          <div className="flex items-start md:items-center gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-transparent transition-colors">
            <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-glow mt-2 md:mt-0 flex-shrink-0"></div>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug">{t.dashboard.activity.assets}</p>
          </div>
          <div className="flex items-start md:items-center gap-4 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-transparent transition-colors">
            <div className="w-2 h-2 rounded-full bg-green-500 mt-2 md:mt-0 flex-shrink-0"></div>
            <p className="text-sm text-gray-600 dark:text-gray-300 leading-snug">{t.dashboard.activity.verified}</p>
          </div>
        </div>
      </div>
    </div>
  );
};