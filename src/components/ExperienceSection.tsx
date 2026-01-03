import { Building2, Calendar, MapPin } from 'lucide-react';

const experiences = [
  {
    company: 'HCLTech',
    role: 'Graduate Engineer Trainee',
    period: 'Aug 2025 – Present',
    location: 'Lucknow, India',
    type: 'Full-time',
    description: [
      'Contributing to AEX, an AI-driven chatbot platform, supporting the creation and enhancement of intelligent conversational tools',
      'Working with Nexthink and SysTrack to monitor end-user environments and implement automation aimed at improving user experience',
      'Assisting in system analysis, performance optimization, and automation within enterprise client environments.',
      'Writing clean, testable, and well-documented code following industry best practices',
      'Gaining exposure to cloud technologies and microservices architecture',
    ],
    technologies: [ 'AEX','Nexthink','Systrack','Java', 'Spring Boot', 'SQL', 'Git', 'Agile'],
  },
  {
    company: 'Phoebe Technologies',
    role: ' Web Developer Intern',
    period: 'Nov 2024 -Aug 2025',
    location: 'Noida, India ',
    type: 'Full-time',
    description: [
      'Developed responsive and user-focused web interfaces with an emphasis on performance and usability',
      'Integrated frontend components with backend services and APIs to support dynamic applications',
      'Contributed to AI-enabled web features to enhance intelligent user interactions',
      'Contributed to AI-enabled features and automation workflows to improve system efficiency and user experience',
    ],
    technologies: ['HTML', 'CSS','Python','React','Node.js','SQL']
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            Professional Experience
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-muted-foreground">
            My professional journey as a GET, where I continue to grow and contribute.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative pl-8 md:pl-0 md:grid md:grid-cols-[200px_1fr] gap-8"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-transparent md:left-[200px] md:ml-4" />
              
              {/* Timeline Dot */}
              <div className="absolute left-[-4px] top-2 w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50 md:left-[196px] md:ml-4" />

              {/* Date Column */}
              <div className="hidden md:block text-right pr-8">
                <span className="text-muted-foreground text-sm">{exp.period}</span>
              </div>

              {/* Content */}
              <div className="glass-card rounded-xl p-6 md:p-8 mb-8 hover:border-primary/30 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-display font-bold text-xl text-foreground mb-1">
                      {exp.role}
                    </h3>
                    <div className="flex items-center gap-2 text-primary">
                      <Building2 size={16} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1 text-sm text-muted-foreground md:text-right">
                    <div className="flex items-center gap-2 md:justify-end">
                      <Calendar size={14} />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 md:justify-end">
                      <MapPin size={14} />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 mb-6">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-xs bg-secondary text-secondary-foreground rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
