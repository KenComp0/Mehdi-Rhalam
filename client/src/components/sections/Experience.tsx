import { useIntersectionReveal } from "@/hooks/use-intersection-reveal";
import { CONFIG } from "@/config";
import { useTranslation } from "@/contexts/TranslationContext";

export default function Experience() {
  const { t } = useTranslation();
  return (
    <section className="w-full py-32 px-6 md:px-12 border-t border-white/5 bg-background" id="experience">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight mb-16 text-text-primary">{t("experience.title")}</h2>
        
        <div className="space-y-12">
          {CONFIG.experience.map((job, index) => (
            <ExperienceItem key={index} job={job} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ExperienceItem({ job }: { job: any }) {
  const { ref, isVisible } = useIntersectionReveal(0.1);
  const { t } = useTranslation();
  
  // Get translation key based on company name
  const getCompanyKey = (company: string, role: string) => {
    if (company.toLowerCase().includes("kwiz")) return "kwiz";
    if (company.toLowerCase().includes("joulia")) {
      if (role.toLowerCase().includes("social") || role.toLowerCase().includes("réseaux")) return "jouliasocial";
      return "joulia";
    }
    if (company.toLowerCase().includes("freelance") || company.toLowerCase().includes("freelance")) {
      if (role.toLowerCase().includes("graphic") || role.toLowerCase().includes("design") || role.toLowerCase().includes("graphique")) return "freelancedesign";
      if (role.toLowerCase().includes("copy") || role.toLowerCase().includes("rédacteur")) return "freelancecopy";
    }
    if (company.toLowerCase().includes("euro") || company.toLowerCase().includes("africaine")) return "euro";
    if (company.toLowerCase().includes("eye")) {
      if (role.toLowerCase().includes("accountant") || role.toLowerCase().includes("comptable")) return "eyeaccountant";
      return "eye";
    }
    if (company.toLowerCase().includes("bmci") || company.toLowerCase().includes("bnp")) return "bmci";
    return "";
  };
  
  const companyKey = getCompanyKey(job.company, job.role);
  const translatedDescription = companyKey ? t(`experience.${companyKey}.description`) : job.description;
  const translatedRole = companyKey ? t(`experience.${companyKey}.role`) : job.role;

  return (
    <div 
      ref={ref}
      className={`grid grid-cols-1 md:grid-cols-12 gap-6 pb-12 border-b border-white/10 last:border-0 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <div className="md:col-span-3">
        <span className="text-accent font-mono text-lg">{job.period}</span>
      </div>
      <div className="md:col-span-4">
        <h3 className="text-xl font-medium mb-1 text-text-primary">{job.company}</h3>
        <span className="text-text-secondary">{translatedRole}</span>
      </div>
      <div className="md:col-span-5">
        <p className="text-text-secondary leading-relaxed">{translatedDescription}</p>
      </div>
    </div>
  );
}
