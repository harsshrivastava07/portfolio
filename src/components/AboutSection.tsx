import { Code2, Lightbulb, Target, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Clean Code',
    description: 'Writing maintainable, readable, and efficient code',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solver',
    description: 'Analytical approach to complex technical challenges',
  },
  {
    icon: Target,
    title: 'Goal-Oriented',
    description: 'Focused on delivering impactful results',
  },
  {
    icon: Zap,
    title: 'Fast Learner',
    description: 'Quick to adapt to new technologies and frameworks',
  },
];

export const AboutSection = () => {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div>
            <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
              About Me
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
              Passionate About{' '}
              <span className="gradient-text">Building Software</span>
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am a technology professional with a strong interest in building secure, scalable,
                and intelligent digital solutions. My transition from academic foundations to real-world 
                enterprise environments has shaped a practical and problem-solving approach to technology.
              </p>
              <p>
                Currently working as a (GET) at HclTech, I am gaining hands-on experience with enterprise 
                systems, modern development practices, and collaborative engineering workflows. This exposure
                has strengthened my understanding of how large-scale systems are designed, secured, and maintained.
              </p>
              <p>
                I believe in writing clean, efficient code and am always eager to explore 
                new technologies. Whether it's backend development, frontend interfaces, 
                or understanding system architecture, I approach each challenge with 
                curiosity and determination.
              </p>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className="glass-card rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
