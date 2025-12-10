import React, { useState, useEffect } from 'react';
import { UserProfile, ContentItem, LandingPageTemplate, ContentType } from '../types';
import { api } from '../services/mockApi';
import { useLanguage } from '../contexts/LanguageContext';

interface ContentProps {
  user: UserProfile;
}

export const Content: React.FC<ContentProps> = ({ user }) => {
  const { t } = useLanguage();
  const [items, setItems] = useState<ContentItem[]>([]);
  const [templates, setTemplates] = useState<LandingPageTemplate[]>([]);
  
  useEffect(() => {
    const loadData = async () => {
      const c = await api.content.getAll();
      const t = await api.content.getTemplates();
      setItems(c);
      setTemplates(t);
    };
    loadData();
  }, []);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(t.content.copied);
  };

  const generateLink = (templateId: string) => {
    return `https://bitradex.com/apn/${templateId}?ref=${user.referral_id}`;
  };

  return (
    <div className="space-y-12">
      {/* Downloads Section */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 transition-colors">
          <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
          {t.content.libraryTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map(item => (
            <div key={item.id} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden group hover:border-cyan-400 dark:hover:border-cyan-500/50 transition-all shadow-sm dark:shadow-none">
              {item.type === ContentType.Creative && item.thumbnail && (
                 <div className="h-40 bg-gray-100 dark:bg-gray-800 overflow-hidden">
                   <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                 </div>
              )}
              {item.type === ContentType.PDF && (
                 <div className="h-40 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                    <svg className="w-16 h-16 text-gray-400 dark:text-gray-600 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                 </div>
              )}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-xs font-bold uppercase text-cyan-600 dark:text-cyan-500">{item.type}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
                <button className="w-full py-2 bg-gray-100 dark:bg-gray-800 hover:bg-cyan-100 dark:hover:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 rounded text-sm font-semibold transition-colors flex items-center justify-center gap-2">
                  <span>{t.content.download}</span>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Landing Pages Section */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2 transition-colors">
          <svg className="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
          {t.content.funnelTitle}
        </h2>
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl divide-y divide-gray-200 dark:divide-gray-800 shadow-sm dark:shadow-none transition-colors">
          {templates.map(tmpl => (
            <div key={tmpl.id} className="p-6 flex flex-col md:flex-row gap-6 items-center">
              <img src={tmpl.thumbnail} alt={tmpl.name} className="w-full md:w-48 h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-700" />
              <div className="flex-1 w-full">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">{tmpl.name}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mt-1 mb-4">{t.content.descTemplate}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 dark:bg-gray-950 p-3 rounded border border-gray-200 dark:border-gray-800 transition-colors">
                    <p className="text-xs text-gray-500 mb-1">{t.content.yourLink}</p>
                    <div className="flex items-center gap-2">
                      <code className="text-cyan-600 dark:text-cyan-400 text-sm truncate flex-1">{generateLink(tmpl.id)}</code>
                      <button 
                        onClick={() => copyToClipboard(generateLink(tmpl.id))}
                        className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                        title={t.content.copyLink}
                      >
                         <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      </button>
                    </div>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(tmpl.template_html)}
                    className="flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded font-medium h-full min-h-[50px] transition-colors border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                  >
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>
                     {t.content.copyHtml}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};