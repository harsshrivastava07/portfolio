import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(217_91%_60%/0.12)_0%,transparent_50%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float animation-delay-300" />
      
      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: 'linear-gradient(hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      <div className="container-custom relative z-10 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Status Badge */}
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 mb-8 hover:scale-105 hover:border-primary/50 transition-all duration-300 cursor-default">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-sm text-muted-foreground">Open to Opportunities</span>
          </div>

          {/* Name Display */}
          <p className="animate-fade-up text-muted-foreground text-lg mb-2 tracking-wider uppercase">
            Hello, I'm
          </p>
          <h2 className="animate-fade-up animation-delay-100 font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl gradient-text mb-4 hover:scale-105 transition-transform duration-500 cursor-default">
            Harsh Srivastava
          </h2>

          {/* Main Headline */}
          <h1 className="animate-fade-up animation-delay-200 font-display font-semibold text-2xl sm:text-3xl md:text-4xl text-foreground/90 mb-6">
            Building Scalable and Digital Solution
          </h1>

          {/* Subtitle */}
          <p className="animate-fade-up animation-delay-200 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Technology professional delivering secure, scalable digital solutions
            with a focus on AI and cybersecurity at{' '}
            <span className="text-foreground font-medium">HCLTech</span>.
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-up animation-delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="hero" size="lg" asChild className="hover:scale-110 transition-transform duration-300">
              <a href="#projects">View My Work</a>
            </Button>
            <Button variant="hero-outline" size="lg" asChild className="hover:scale-110 transition-transform duration-300">
              <a href="#contact">Let's Connect</a>
            </Button>
          </div>

          {/* Social Links */}
          <div className="animate-fade-up animation-delay-400 flex items-center justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon p-3 rounded-full bg-secondary/50 border border-border/50 text-muted-foreground"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon p-3 rounded-full bg-secondary/50 border border-border/50 text-muted-foreground"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:hello@example.com"
              className="social-icon p-3 rounded-full bg-secondary/50 border border-border/50 text-muted-foreground"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-up animation-delay-500">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown size={16} className="animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
};
