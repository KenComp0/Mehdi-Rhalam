import imgAbstract1 from "@assets/generated_images/abstract_organic_curves_in_burgundy_and_orange.png";
import imgAbstract2 from "@assets/generated_images/minimalist_typographic_texture_burgundy.png";
import imgAbstract3 from "@assets/generated_images/fluid_abstract_shapes_orange_and_cream.png";

// Fallback to existing images if generation hasn't happened yet in this specific run, 
// but we expect the tool to run in parallel. 
// For safety in the prompt context, I will assume the paths above will be valid after generation.

export const CONFIG = {
  name: "Mehdi Rhalam",
  role: "Digital Marketing & Graphic Design",
  intro: "Media Buyer and Graphic Design Artist specializing in digital marketing, social media management, and creative design solutions.",

  // Key focus areas in digital marketing
  projects: [
    {
      id: 1,
      title: "Digital Marketing",
      description: "Strategic digital marketing campaigns and social media management for brands.",
      image: imgAbstract1, 
      video: "",
      category: "Marketing"
    },
    {
      id: 2,
      title: "Graphic Design",
      description: "Creative graphic design solutions and visual branding for businesses.",
      image: imgAbstract3,
      video: "",
      category: "Design"
    },
    {
      id: 3,
      title: "Media Buying",
      description: "Expert media buying strategies and campaign optimization across platforms.",
      image: imgAbstract2,
      video: "",
      category: "Advertising"
    }
  ],

  experience: [
    {
      company: "Kwiz Academy",
      role: "Media Buyer",
      period: "May 2023 – Present",
      description: "Managing media buying campaigns and optimizing advertising performance across digital platforms. Casablanca-Settat, Morocco."
    },
    {
      company: "Joulia",
      role: "Media Buyer",
      period: "Apr 2023 – Present",
      description: "Strategic media buying and campaign management for digital advertising. Casablanca-Settat, Morocco."
    },
    {
      company: "Joulia",
      role: "Social Media Manager",
      period: "Sep 2022 – Present",
      description: "Managing social media presence, content strategy, and community engagement for brands. Casablanca-Settat, Morocco."
    },
    {
      company: "Freelance",
      role: "Graphic Design Artist",
      period: "Dec 2021 – Present",
      description: "Creating visual designs, branding materials, and creative graphics for clients across various industries."
    },
    {
      company: "EURO AFRICAINE de Transport et Logistique",
      role: "Exploitation Intern",
      period: "Oct 2021 – Present",
      description: "Operations and logistics management internship. Casablanca-Settat, Morocco."
    },
    {
      company: "Eye Sécurité",
      role: "Site Control",
      period: "Apr 2018 – Present",
      description: "Site supervision and control operations. Casablanca-Settat, Morocco."
    },
    {
      company: "Eye Sécurité",
      role: "Accountant",
      period: "Jan 2017 – Jan 2019",
      description: "Financial accounting and bookkeeping responsibilities. Casablanca-Settat, Morocco."
    },
    {
      company: "BMCI Groupe BNP Paribas",
      role: "Observation Intern",
      period: "Aug 2021",
      description: "One-month observation internship in banking operations. Casablanca-Settat, Morocco."
    },
    {
      company: "Freelance",
      role: "Marketing Copywriter",
      period: "Dec 2019 – Dec 2020",
      description: "Creating marketing copy and content for digital campaigns and brand communications."
    }
  ],

  education: [
    {
      institution: "Université Hassan II Aïn Chock de Casablanca",
      degree: "Licence, Économie",
      period: "2018 – 2021"
    },
    {
      institution: "Centre Culturel Français",
      degree: "B1-B2 French Language",
      period: "2016"
    },
    {
      institution: "Lycée Technique Anoual",
      degree: "Technical Baccalaureate",
      period: "2014 – 2016"
    }
  ],

  skills: [
    "Digital Marketing",
    "Graphic Design",
    "Media Buying",
    "Social Media Management",
    "NFT",
    "SEO",
    "Google Ads",
    "Marketing Copywriting",
    "Brand Management"
  ],

  contact: {
    email: "mehdi.rhalam@example.com", // Placeholder - update with actual email if available
    linkedin: "https://www.linkedin.com/in/mehdi-rhalam-a885811b3",
    location: "Casablanca, Morocco"
  },
  
  // Editorial Slider Content - Expertise Areas
  editorial: [
    {
      id: 1,
      title: "Digital Marketing",
      description: "Strategic digital marketing campaigns with expertise in SEO, Google Ads, and social media management.",
      image: imgAbstract1
    },
    {
      id: 2,
      title: "Creative Design",
      description: "Professional graphic design and visual branding solutions for businesses and brands.",
      image: imgAbstract3
    },
    {
      id: 3,
      title: "Media Strategy",
      description: "Expert media buying and campaign optimization across digital advertising platforms.",
      image: imgAbstract2
    }
  ]
}
