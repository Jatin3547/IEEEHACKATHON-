'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const translations = {
  en: {
    nav: {
      home: 'Home',
      seniorRegister: 'For Seniors',
      companyRegister: 'For Companies',
      admin: 'Admin',
      dashboard: 'Dashboard'
    },
    hero: {
      title: 'Connecting Experience with Opportunity.',
      subtitle:
        'SeniorConnect links skilled senior citizens with organisations seeking part-time, freelance, and consultancy expertise.',
      seniorCta: 'Register as Senior Citizen',
      companyCta: 'Register as Company'
    },
    howItWorks: {
      title: 'How SeniorConnect Works',
      steps: [
        {
          title: 'Create Your Profile',
          description: 'Share your experience, skills, and work preferences in minutes.'
        },
        {
          title: 'Match with Opportunities',
          description: 'Discover curated roles that meet your expertise and schedule.'
        },
        {
          title: 'Collaborate & Earn',
          description: 'Start engagements confidently with secure payments and support.'
        }
      ]
    },
    testimonials: {
      title: 'Voices of Experience'
    },
    footer: {
      contact: 'Contact',
      email: 'support@seniorconnect.com',
      phone: '+91 98765 43210',
      address: 'New Delhi, India'
    },
    dashboards: {
      senior: {
        profile: 'Profile Overview',
        browseJobs: 'Browse Jobs',
        applications: 'Application Status'
      },
      company: {
        createJob: 'Create New Job',
        manageJobs: 'Manage Job Posts',
        applicants: 'Recent Applicants'
      },
      admin: {
        users: 'Manage Users',
        jobs: 'Manage Job Posts',
        payments: 'Commission Tracker'
      }
    }
  },
  hi: {
    nav: {
      home: 'होम',
      seniorRegister: 'सीनियर पंजीकरण',
      companyRegister: 'कंपनी पंजीकरण',
      admin: 'प्रशासन',
      dashboard: 'डैशबोर्ड'
    },
    hero: {
      title: 'अनुभव को अवसर से जोड़ना।',
      subtitle:
        'सीनियरकनेक्ट कुशल वरिष्ठ नागरिकों को पार्ट-टाइम, फ्रीलांस और परामर्श विशेषज्ञता चाहने वाले संगठनों से जोड़ता है।',
      seniorCta: 'वरिष्ठ नागरिक के रूप में पंजीकरण करें',
      companyCta: 'कंपनी के रूप में पंजीकरण करें'
    },
    howItWorks: {
      title: 'सीनियरकनेक्ट कैसे काम करता है',
      steps: [
        {
          title: 'अपनी प्रोफ़ाइल बनाएं',
          description: 'कुछ ही मिनटों में अपना अनुभव, कौशल और कार्य वरीयताएँ साझा करें।'
        },
        {
          title: 'अवसरों से मेल करें',
          description: 'अपनी विशेषज्ञता और समय-सारणी के अनुरूप चयनित भूमिकाएँ खोजें।'
        },
        {
          title: 'सहयोग करें और कमाएं',
          description: 'सुरक्षित भुगतान और सहायता के साथ आत्मविश्वास से कार्य शुरू करें।'
        }
      ]
    },
    testimonials: {
      title: 'अनुभव की आवाज़ें'
    },
    footer: {
      contact: 'संपर्क',
      email: 'support@seniorconnect.com',
      phone: '+91 98765 43210',
      address: 'नई दिल्ली, भारत'
    },
    dashboards: {
      senior: {
        profile: 'प्रोफ़ाइल अवलोकन',
        browseJobs: 'नौकरियाँ देखें',
        applications: 'आवेदन स्थिति'
      },
      company: {
        createJob: 'नई नौकरी बनाएं',
        manageJobs: 'नौकरी पोस्ट प्रबंधित करें',
        applicants: 'हाल के आवेदक'
      },
      admin: {
        users: 'उपयोगकर्ताओं का प्रबंधन',
        jobs: 'नौकरी पोस्ट प्रबंधन',
        payments: 'कमीशन ट्रैकर'
      }
    }
  }
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('seniorconnect-language') : null;
    if (stored && (stored === 'en' || stored === 'hi')) {
      setLanguage(stored);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('seniorconnect-language', language);
      document.documentElement.lang = language === 'hi' ? 'hi' : 'en';
    }
  }, [language]);

  const value = useMemo(() => {
    const translate = (path, fallback = '') => {
      if (!path) return fallback;
      return path.split('.').reduce((acc, key) => acc?.[key], translations[language]) ?? fallback ?? path;
    };

    return {
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en')),
      t: translate,
      copy: translations[language]
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

