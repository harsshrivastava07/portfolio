import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = {
  degree: 'Bachelor of Technology (B.Tech)',
  field: 'Computer Science Engineering',
  institution: 'Dr APJ Abdul Kalam Technical University',
  period: '2021 – 2025',
  achievements: [
    'Completed coursework in Data Structures, Algorithms, Database Management, and Software Engineering',
    'Developed multiple academic projects demonstrating practical application of theoretical concepts',
    'Participated in coding competitions and technical events',
    'Maintained consistent academic performance throughout the program',
  ],
};

const certifications = [
  {
    title: 'AEX AI / Nexthink / Systrack Certification',
    issuer: 'HclTech /Percipio',
    year: '2025',
  },
  {
    title: 'Data Analysis with Python',
    issuer: 'IBM',
    year: '2025',
  },
  {
    title: 'Full Stack Development',
    issuer: 'IIIT Allahabad',
    year: '2024',
  },
];

export const EducationSection = () => {
  return (
    <section id="education" className="section-padding relative">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            Education
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Academic <span className="gradient-text">Background</span>
          </h2>
          <p className="text-muted-foreground">
            My educational foundation in Computer Science and professional certifications.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Education Card */}
          <div className="glass-card rounded-xl p-8 hover:border-primary/30 transition-all duration-300">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center shrink-0">
                <GraduationCap className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-foreground mb-1">
                  {education.degree}
                </h3>
                <p className="text-primary font-medium">{education.field}</p>
                <p className="text-muted-foreground text-sm mt-1">
                  {education.institution}
                </p>
                <div className="flex items-center gap-2 text-muted-foreground text-sm mt-2">
                  <Calendar size={14} />
                  <span>{education.period}</span>
                </div>
              </div>
            </div>

            <ul className="space-y-3">
              {education.achievements.map((item, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications Card */}
          <div className="glass-card rounded-xl p-8 hover:border-primary/30 transition-all duration-300">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center shrink-0">
                <Award className="w-7 h-7 text-accent" />
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-foreground">
                  Certifications
                </h3>
                <p className="text-muted-foreground text-sm">
                  Professional credentials & achievements
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-secondary/50 border border-border/50 hover:border-primary/30 transition-all duration-300"
                >
                  <h4 className="font-medium text-foreground mb-1">{cert.title}</h4>
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{cert.issuer}</span>
                    <span>{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
