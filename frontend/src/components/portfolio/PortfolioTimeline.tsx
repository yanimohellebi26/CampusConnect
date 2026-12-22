import type { PortfolioData } from '../../types/portfolio';

interface PortfolioTimelineProps {
  data: PortfolioData;
  headingClass: string;
  itemClass: string;
  accentClass: string;
  mutedClass: string;
}

/** Expériences et formation, avec les couleurs du thème qui l'affiche. */
export function PortfolioTimeline({ data, headingClass, itemClass, accentClass, mutedClass }: PortfolioTimelineProps) {
  return (
    <>
      {data.experiences.length > 0 && (
        <div className="mb-12">
          <h2 className={headingClass}>Expériences</h2>
          <div className="space-y-6">
            {data.experiences.map((experience) => (
              <div key={experience.id} className={itemClass}>
                <h3 className="text-xl font-semibold">{experience.role}</h3>
                <p className={accentClass}>
                  {[experience.company, experience.location].filter(Boolean).join(' · ')}
                </p>
                <p className={`text-sm mb-2 ${mutedClass}`}>{experience.period}</p>
                <p className={mutedClass}>{experience.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      {data.education.length > 0 && (
        <div>
          <h2 className={headingClass}>Formation</h2>
          <div className="space-y-6">
            {data.education.map((education, index) => (
              <div key={index} className={itemClass}>
                <h3 className="text-xl font-semibold">{education.degree}</h3>
                <p className={accentClass}>{education.school}</p>
                <p className={`text-sm mb-2 ${mutedClass}`}>{education.period}</p>
                {education.description && <p className={mutedClass}>{education.description}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
