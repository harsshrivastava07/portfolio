import { Mail, Linkedin, Github, MapPin, Send, Phone}from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'harshsrivastava2592002@gmail.com',
    href: 'mailto:harshsrivastava2592002@gmail.com',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/harsh-srivastava',
    href: 'https://linkedin.com/in/harsh-srivastava-7a8442225'
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/harshsrivastava07',
    href: 'https://github.com/harsshrivastava07'
  },
  {
    icon: Phone,
    label: 'Mobile No',
    value: '+91 6387491869',
    href: 'tel:+916387491869',
  },
];

export const ContactSection = () => {
  return (
    <section id="contact" className="section-padding relative bg-secondary/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(217_91%_60%/0.1)_0%,transparent_60%)]" />

      <div className="container-custom relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            Get in Touch
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-muted-foreground">
            I'm currently open to new opportunities and would love to hear from you.
            Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-8">
              {/* Contact Info */}
              <div>
                <h3 className="font-display font-semibold text-xl mb-6 text-foreground">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  {contactInfo.map((item) => (
                    <div key={item.label} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">{item.label}</p>
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith('mailto') ? undefined : '_blank'}
                            rel="noopener noreferrer"
                            className="text-foreground hover:text-primary transition-colors font-medium"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <span className="text-foreground font-medium">{item.value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-muted-foreground text-sm mb-4">
                    Prefer to connect on social media?
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={20} />
                    </a>
                    <a
                      href="https://github.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href="mailto:yourname@email.com"
                      className="p-3 rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition-all duration-300"
                      aria-label="Email"
                    >
                      <Mail size={20} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Message CTA */}
              <div className="flex flex-col justify-center items-center text-center p-8 rounded-xl bg-gradient-to-br from-primary/5 to-accent/5 border border-border/50">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 animate-pulse-glow">
                  <Send className="w-7 h-7 text-primary-foreground" />
                </div>
                <h4 className="font-display font-semibold text-lg mb-2 text-foreground">
                  Ready to Start a Conversation?
                </h4>
                <p className="text-muted-foreground text-sm mb-6">
                  Click below to send me an email directly. I typically respond within 24-48 hours.
                </p>
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=harshsrivastava2592002@gmail.com" 
                 target="_blank"  
                 rel="noopener noreferrer"
                >
                  <Button variant="hero" size="lg">
                    Send Email 
                    </Button>
                </a>
              </div>
            </div>  
          </div>
        </div>
      </div>
    </section>
  );
};
