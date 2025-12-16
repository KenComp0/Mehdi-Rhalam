import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Language = "en" | "fr";

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

// Translation data
const translations = {
  en: {
    // Navbar
    "nav.about": "About",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.work": "Work",
    "nav.contact": "Contact",
    
    // Hero
    "hero.title1": "DIGITAL",
    "hero.title2": "MARKETING",
    "hero.title3": "EXPERT",
    "hero.scroll": "Scroll",
    
    // About
    "about.title": "About Me",
    "about.description": "I am a Digital Marketing and Graphic Design professional, actively seeking employment opportunities, specialized in",
    "about.description2": "Media Buying & Creative Design",
    "about.description3": "With extensive experience in digital marketing, social media management, graphic design, and media buying since 2019.",
    
    // Experience
    "experience.title": "Experience",
    "experience.kwiz.description": "Managing media buying campaigns and optimizing advertising performance across digital platforms. Casablanca-Settat, Morocco.",
    "experience.kwiz.role": "Media Buyer",
    "experience.joulia.description": "Strategic media buying and campaign management for digital advertising. Casablanca-Settat, Morocco.",
    "experience.joulia.role": "Media Buyer",
    "experience.jouliasocial.description": "Managing social media presence, content strategy, and community engagement for brands. Casablanca-Settat, Morocco.",
    "experience.jouliasocial.role": "Social Media Manager",
    "experience.freelancedesign.description": "Creating visual designs, branding materials, and creative graphics for clients across various industries.",
    "experience.freelancedesign.role": "Graphic Design Artist",
    "experience.euro.description": "Operations and logistics management internship. Casablanca-Settat, Morocco.",
    "experience.euro.role": "Exploitation Intern",
    "experience.eye.description": "Site supervision and control operations. Casablanca-Settat, Morocco.",
    "experience.eye.role": "Site Control",
    "experience.eyeaccountant.description": "Financial accounting and bookkeeping responsibilities. Casablanca-Settat, Morocco.",
    "experience.eyeaccountant.role": "Accountant",
    "experience.bmci.description": "One-month observation internship in banking operations. Casablanca-Settat, Morocco.",
    "experience.bmci.role": "Observation Intern",
    "experience.freelancecopy.description": "Creating marketing copy and content for digital campaigns and brand communications.",
    "experience.freelancecopy.role": "Marketing Copywriter",
    
    // Education
    "education.title": "Education",
    
    // Contact
    "contact.title": "Let's Connect",
    
    // Footer
    "footer.copyright": "Digital Marketing Portfolio",
    
    // Skills (from config - will be handled separately)
    "skills.marketing": "Digital Marketing",
    "skills.design": "Graphic Design",
    "skills.media": "Media Buying",
    "skills.social": "Social Media Management",
    "skills.nft": "NFT",
    "skills.seo": "SEO",
    "skills.ads": "Google Ads",
    "skills.copywriting": "Marketing Copywriting",
    "skills.branding": "Brand Management",
    
    // Projects
    "projects.marketing.title": "Digital Marketing",
    "projects.marketing.description": "Strategic digital marketing campaigns and social media management for brands.",
    "projects.design.title": "Graphic Design",
    "projects.design.description": "Creative graphic design solutions and visual branding for businesses.",
    "projects.media.title": "Media Buying",
    "projects.media.description": "Expert media buying strategies and campaign optimization across platforms.",
    
    // Editorial
    "editorial.marketing.title": "Digital Marketing",
    "editorial.marketing.description": "Strategic digital marketing campaigns with expertise in SEO, Google Ads, and social media management.",
    "editorial.design.title": "Creative Design",
    "editorial.design.description": "Professional graphic design and visual branding solutions for businesses and brands.",
    "editorial.media.title": "Media Strategy",
    "editorial.media.description": "Expert media buying and campaign optimization across digital advertising platforms.",
    
    // Projects
    "projects.title": "Key Focus Areas",
    
    // Methodology
    "methodology.title": "Methodology",
  },
  fr: {
    // Navbar
    "nav.about": "À propos",
    "nav.experience": "Expérience",
    "nav.education": "Formation",
    "nav.work": "Travail",
    "nav.contact": "Contact",
    
    // Hero
    "hero.title1": "MARKETING",
    "hero.title2": "NUMÉRIQUE",
    "hero.title3": "EXPERT",
    "hero.scroll": "Défiler",
    
    // About
    "about.title": "À propos de moi",
    "about.description": "Je suis un professionnel du Marketing Digital et du Design Graphique, en recherche active d'emploi, spécialisé en",
    "about.description2": "Achat Média & Design Créatif",
    "about.description3": "Avec une vaste expérience en marketing digital, gestion des réseaux sociaux, design graphique et achat média depuis 2019.",
    
    // Experience
    "experience.title": "Expérience",
    "experience.kwiz.description": "Gestion de campagnes d'achat média et optimisation des performances publicitaires sur les plateformes numériques. Casablanca-Settat, Maroc.",
    "experience.kwiz.role": "Acheteur Média",
    "experience.joulia.description": "Achat média stratégique et gestion de campagnes pour la publicité numérique. Casablanca-Settat, Maroc.",
    "experience.joulia.role": "Acheteur Média",
    "experience.jouliasocial.description": "Gestion de la présence sur les réseaux sociaux, stratégie de contenu et engagement communautaire pour les marques. Casablanca-Settat, Maroc.",
    "experience.jouliasocial.role": "Responsable des Réseaux Sociaux",
    "experience.freelancedesign.description": "Création de designs visuels, matériaux de branding et graphiques créatifs pour des clients de diverses industries.",
    "experience.freelancedesign.role": "Artiste Design Graphique",
    "experience.euro.description": "Stage en gestion des opérations et de la logistique. Casablanca-Settat, Maroc.",
    "experience.euro.role": "Stagiaire d'Exploitation",
    "experience.eye.description": "Supervision et contrôle de chantier. Casablanca-Settat, Maroc.",
    "experience.eye.role": "Contrôle de Chantier",
    "experience.eyeaccountant.description": "Responsabilités en comptabilité financière et tenue de livres. Casablanca-Settat, Maroc.",
    "experience.eyeaccountant.role": "Comptable",
    "experience.bmci.description": "Stage d'observation d'un mois dans les opérations bancaires. Casablanca-Settat, Maroc.",
    "experience.bmci.role": "Stagiaire d'Observation",
    "experience.freelancecopy.description": "Création de textes marketing et de contenu pour campagnes numériques et communications de marque.",
    "experience.freelancecopy.role": "Rédacteur Marketing",
    
    // Education
    "education.title": "Formation",
    
    // Contact
    "contact.title": "Restons en contact",
    
    // Footer
    "footer.copyright": "Portfolio Marketing Digital",
    
    // Skills
    "skills.marketing": "Marketing Digital",
    "skills.design": "Design Graphique",
    "skills.media": "Achat Média",
    "skills.social": "Gestion des Réseaux Sociaux",
    "skills.nft": "NFT",
    "skills.seo": "SEO",
    "skills.ads": "Google Ads",
    "skills.copywriting": "Rédaction Marketing",
    "skills.branding": "Gestion de Marque",
    
    // Projects
    "projects.marketing.title": "Marketing Digital",
    "projects.marketing.description": "Campagnes de marketing digital stratégiques et gestion des réseaux sociaux pour les marques.",
    "projects.design.title": "Design Graphique",
    "projects.design.description": "Solutions créatives de design graphique et branding visuel pour les entreprises.",
    "projects.media.title": "Achat Média",
    "projects.media.description": "Stratégies expertes d'achat média et optimisation de campagnes sur toutes les plateformes.",
    
    // Editorial
    "editorial.marketing.title": "Marketing Digital",
    "editorial.marketing.description": "Campagnes de marketing digital stratégiques avec expertise en SEO, Google Ads et gestion des réseaux sociaux.",
    "editorial.design.title": "Design Créatif",
    "editorial.design.description": "Solutions professionnelles de design graphique et branding visuel pour les entreprises et marques.",
    "editorial.media.title": "Stratégie Média",
    "editorial.media.description": "Expertise en achat média et optimisation de campagnes sur les plateformes publicitaires numériques.",
    
    // Projects
    "projects.title": "Domaines Clés",
    
    // Methodology
    "methodology.title": "Méthodologie",
  }
};

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    // Get language from localStorage or default to English
    const saved = localStorage.getItem("language") as Language;
    return saved === "fr" ? "fr" : "en";
  });

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
}

export function useTranslation() {
  const context = useContext(TranslationContext);
  if (context === undefined) {
    throw new Error("useTranslation must be used within a TranslationProvider");
  }
  return context;
}

