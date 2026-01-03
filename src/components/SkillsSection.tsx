const skillCategories = [
  {
    title: 'Programming Languages',
    skills: ['Java', 'Python', 'C', 'C++', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Web Technologies',
    skills: ['HTML5', 'CSS3', 'React', 'Node.js', 'REST APIs', 'JSON'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQL Queries', 'Database Design'],
  },
  {
    title: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Linux', 'AWS Basics', 'Docker Basics'],
  },
  {
    title: 'Concepts & Methodologies',
    skills: ['OOP', 'Data Structures', 'Algorithms', 'Agile/Scrum', 'Problem Solving'],
  },
];

export const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding relative bg-secondary/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,hsl(199_89%_48%/0.08)_0%,transparent_50%)]" />
      
      <div className="container-custom relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            Technical Skills
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-muted-foreground">
            A collection of technologies and tools I work with to build robust software solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all duration-300"
              style={{ animationDelay: `${categoryIndex * 100}ms` }}
            >
              <h3 className="font-display font-semibold text-lg mb-4 text-foreground">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-badge px-3 py-1.5 text-sm bg-primary/10 text-primary border border-primary/20 rounded-full cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
