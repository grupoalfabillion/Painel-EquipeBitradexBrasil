import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'en' | 'pt' | 'es';

const translations = {
  en: {
    nav: {
      dashboard: 'Dashboard',
      leads: 'My Leads',
      content: 'Premium Content',
      video: 'APN Funnel',
      profile: 'Profile',
      logout: 'Logout'
    },
    auth: {
      title: 'Professional Crypto Network',
      access: 'Access Dashboard',
      join: 'Join the Revolution',
      name: 'Full Name',
      email: 'Email Address',
      password: 'Password',
      signInBtn: 'Sign In',
      signUpBtn: 'Create Account',
      processing: 'Processing...',
      noAccount: "Don't have an account? Sign up",
      hasAccount: "Already have an account? Sign in",
      error: 'Authentication failed'
    },
    dashboard: {
      welcome: 'Welcome back',
      personalId: 'Your personal referral ID',
      status: 'Status',
      stats: {
        totalLeads: 'Total Leads',
        conversion: 'Conversion Rate',
        commissions: 'Pending Commissions'
      },
      activity: {
        title: 'Recent System Notifications',
        assets: 'New marketing assets available in the Content Library.',
        verified: 'Your profile status was verified successfully.'
      }
    },
    leads: {
      tabTable: 'My Leads Dashboard',
      tabCapture: 'Test Lead Capture (Simulated)',
      table: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        date: 'Date',
        status: 'Status',
        actions: 'Actions',
        details: 'Details',
        loading: 'Loading...',
        empty: 'No leads found.'
      },
      capture: {
        title: 'Simulate Funnel Capture',
        desc: 'This form simulates what a lead sees. It uses the referral_id to assign the lead to you.',
        simLabel: 'Simulated URL Parameter',
        simHint: "Try changing this to see error handling (valid: 'admin01')",
        phName: 'Lead Name',
        phPhone: 'Phone Number',
        phEmail: 'Email Address',
        submit: 'Submit Lead',
        success: 'Lead captured successfully! Check your dashboard.',
        error: 'Failed to capture lead. Invalid referral ID?'
      }
    },
    content: {
      libraryTitle: 'Resource Library',
      download: 'Download Asset',
      funnelTitle: 'Funnel Templates',
      descTemplate: 'High-conversion APN landing page template.',
      yourLink: 'Your Personal Affiliate Link',
      copyLink: 'Copy Link',
      copyHtml: 'Copy HTML Source',
      copied: 'Copied to clipboard!'
    },
    video: {
      title: 'The Algorithm Revealed',
      subtitle: 'Watch this exclusive training to understand how the APN system generates automated leads.',
      warning: 'Do not close this tab.',
      live: 'LIVE',
      unlocksIn: 'Opportunity Unlocks In',
      wait: 'Wait for the presentation to reveal the button.',
      cta: 'CLAIM YOUR ACCESS NOW',
      spots: 'Limited spots available for this cohort.'
    },
    profile: {
      title: 'Account Settings',
      emailLabel: 'Email (Read Only)',
      nameLabel: 'Full Name',
      phoneLabel: 'Phone Number',
      saveBtn: 'Update Profile',
      saving: 'Saving...',
      success: 'Profile updated successfully.'
    }
  },
  pt: {
    nav: {
      dashboard: 'Painel',
      leads: 'Meus Leads',
      content: 'Conteúdo Premium',
      video: 'Funil APN',
      profile: 'Perfil',
      logout: 'Sair'
    },
    auth: {
      title: 'Rede Profissional de Cripto',
      access: 'Acessar Painel',
      join: 'Junte-se à Revolução',
      name: 'Nome Completo',
      email: 'Endereço de E-mail',
      password: 'Senha',
      signInBtn: 'Entrar',
      signUpBtn: 'Criar Conta',
      processing: 'Processando...',
      noAccount: "Não tem conta? Cadastre-se",
      hasAccount: "Já tem conta? Entrar",
      error: 'Falha na autenticação'
    },
    dashboard: {
      welcome: 'Bem-vindo de volta',
      personalId: 'Seu ID de referência',
      status: 'Status',
      stats: {
        totalLeads: 'Total de Leads',
        conversion: 'Taxa de Conversão',
        commissions: 'Comissões Pendentes'
      },
      activity: {
        title: 'Notificações Recentes',
        assets: 'Novos materiais de marketing disponíveis na Biblioteca.',
        verified: 'Seu status de perfil foi verificado com sucesso.'
      }
    },
    leads: {
      tabTable: 'Painel de Leads',
      tabCapture: 'Teste de Captura (Simulado)',
      table: {
        name: 'Nome',
        email: 'E-mail',
        phone: 'Telefone',
        date: 'Data',
        status: 'Status',
        actions: 'Ações',
        details: 'Detalhes',
        loading: 'Carregando...',
        empty: 'Nenhum lead encontrado.'
      },
      capture: {
        title: 'Simular Captura de Funil',
        desc: 'Este formulário simula o que um lead vê. Ele usa o referral_id para atribuir o lead a você.',
        simLabel: 'Parâmetro de URL Simulado',
        simHint: "Tente mudar isso para ver o erro (válido: 'admin01')",
        phName: 'Nome do Lead',
        phPhone: 'Telefone',
        phEmail: 'Endereço de E-mail',
        submit: 'Enviar Lead',
        success: 'Lead capturado com sucesso! Verifique seu painel.',
        error: 'Falha ao capturar. ID de referência inválido?'
      }
    },
    content: {
      libraryTitle: 'Biblioteca de Recursos',
      download: 'Baixar Arquivo',
      funnelTitle: 'Modelos de Funil',
      descTemplate: 'Modelo de página de alta conversão APN.',
      yourLink: 'Seu Link de Afiliado',
      copyLink: 'Copiar Link',
      copyHtml: 'Copiar HTML',
      copied: 'Copiado para a área de transferência!'
    },
    video: {
      title: 'O Algoritmo Revelado',
      subtitle: 'Assista a este treinamento exclusivo para entender como o sistema APN gera leads automáticos.',
      warning: 'Não feche esta aba.',
      live: 'AO VIVO',
      unlocksIn: 'Oportunidade Desbloqueia em',
      wait: 'Aguarde a apresentação para revelar o botão.',
      cta: 'GARANTIR ACESSO AGORA',
      spots: 'Vagas limitadas para esta turma.'
    },
    profile: {
      title: 'Configurações da Conta',
      emailLabel: 'E-mail (Somente Leitura)',
      nameLabel: 'Nome Completo',
      phoneLabel: 'Telefone',
      saveBtn: 'Atualizar Perfil',
      saving: 'Salvando...',
      success: 'Perfil atualizado com sucesso.'
    }
  },
  es: {
    nav: {
      dashboard: 'Panel',
      leads: 'Mis Leads',
      content: 'Contenido Premium',
      video: 'Embudo APN',
      profile: 'Perfil',
      logout: 'Cerrar Sesión'
    },
    auth: {
      title: 'Red Profesional Crypto',
      access: 'Acceder al Panel',
      join: 'Únete a la Revolución',
      name: 'Nombre Completo',
      email: 'Correo Electrónico',
      password: 'Contraseña',
      signInBtn: 'Iniciar Sesión',
      signUpBtn: 'Crear Cuenta',
      processing: 'Procesando...',
      noAccount: "¿No tienes cuenta? Regístrate",
      hasAccount: "¿Ya tienes cuenta? Inicia sesión",
      error: 'Error de autenticación'
    },
    dashboard: {
      welcome: 'Bienvenido de nuevo',
      personalId: 'Tu ID de referencia',
      status: 'Estado',
      stats: {
        totalLeads: 'Total de Leads',
        conversion: 'Tasa de Conversión',
        commissions: 'Comisiones Pendientes'
      },
      activity: {
        title: 'Notificaciones Recientes',
        assets: 'Nuevos activos de marketing disponibles en la Biblioteca.',
        verified: 'Tu estado de perfil fue verificado exitosamente.'
      }
    },
    leads: {
      tabTable: 'Panel de Mis Leads',
      tabCapture: 'Prueba de Captura (Simulado)',
      table: {
        name: 'Nombre',
        email: 'Correo',
        phone: 'Teléfono',
        date: 'Fecha',
        status: 'Estado',
        actions: 'Acciones',
        details: 'Detalles',
        loading: 'Cargando...',
        empty: 'No se encontraron leads.'
      },
      capture: {
        title: 'Simular Captura de Embudo',
        desc: 'Este formulario simula lo que ve un lead. Usa el referral_id para asignarte el lead.',
        simLabel: 'Parámetro URL Simulado',
        simHint: "Intenta cambiar esto para ver errores (válido: 'admin01')",
        phName: 'Nombre del Lead',
        phPhone: 'Número de Teléfono',
        phEmail: 'Correo Electrónico',
        submit: 'Enviar Lead',
        success: '¡Lead capturado con éxito! Revisa tu panel.',
        error: 'Fallo al capturar. ¿ID de referencia inválido?'
      }
    },
    content: {
      libraryTitle: 'Biblioteca de Recursos',
      download: 'Descargar Recurso',
      funnelTitle: 'Plantillas de Embudo',
      descTemplate: 'Plantilla de página de aterrizaje APN de alta conversión.',
      yourLink: 'Tu Enlace de Afiliado',
      copyLink: 'Copiar Enlace',
      copyHtml: 'Copiar Fuente HTML',
      copied: '¡Copiado al portapapeles!'
    },
    video: {
      title: 'El Algoritmo Revelado',
      subtitle: 'Mira este entrenamiento exclusivo para entender cómo el sistema APN genera leads automatizados.',
      warning: 'No cierres esta pestaña.',
      live: 'EN VIVO',
      unlocksIn: 'La Oportunidad se Desbloquea en',
      wait: 'Espera a la presentación para revelar el botón.',
      cta: 'RECLAMA TU ACCESO AHORA',
      spots: 'Lugares limitados para este grupo.'
    },
    profile: {
      title: 'Configuración de Cuenta',
      emailLabel: 'Correo (Solo Lectura)',
      nameLabel: 'Nombre Completo',
      phoneLabel: 'Teléfono',
      saveBtn: 'Actualizar Perfil',
      saving: 'Guardando...',
      success: 'Perfil actualizado exitosamente.'
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('language') as Language) || 'en';
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const value = {
    language,
    setLanguage,
    t: translations[language]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
