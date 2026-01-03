import { ExternalLink, Github, Folder } from 'lucide-react';
import { Button } from '@/components/ui/button';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration. Implemented responsive design and optimized database queries for better performance.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    category: 'Full Stack',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'Task Management System',
    description:
      'A collaborative task management tool featuring real-time updates, drag-and-drop functionality, and team collaboration features. Built with a focus on user experience and productivity.',
    technologies: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    category: 'Backend',
    github: 'https://github.com',
  },
  {
    title: 'Weather Forecast App',
    description:
      'A responsive weather application that provides real-time weather data, 5-day forecasts, and location-based services. Integrated with third-party weather APIs for accurate predictions.',
    technologies: ['JavaScript', 'HTML/CSS', 'Weather API', 'Geolocation'],
    category: 'Frontend',
    github: 'https://github.com',
    live: 'https://example.com',
  },
  {
    title: 'Student Portal',
    description:
      'An academic management system for students to view grades, attendance, and course materials. Includes an admin dashboard for faculty to manage student records.',
    technologies: ['Python', 'Django', 'PostgreSQL', 'Bootstrap'],
    category: 'Full Stack',
    github: 'https://github.com',
  },
  {
    title: 'Chat Application',
    description:
      'Real-time messaging application with support for group chats, file sharing, and message encryption. Implemented WebSocket for instant message delivery.',
    technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    category: 'Full Stack',
    github: 'https://github.com',
  },
  {
    title: 'Algorithm Visualizer',
    description:
      'An interactive tool for visualizing sorting and pathfinding algorithms. Helps students understand algorithm complexity and behavior through animations.',
    technologies: ['JavaScript', 'Canvas API', 'CSS Animations'],
    category: 'Educational',
    github: 'https://github.com',
    live: 'https://example.com',
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding relative bg-secondary/20">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,hsl(217_91%_60%/0.08)_0%,transparent_50%)]" />

      <div className="container-custom relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-primary font-medium text-sm uppercase tracking-widest mb-4">
            Portfolio
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground">
            A selection of projects that showcase my skills in software development,
            problem-solving, and creating user-friendly applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="glass-card rounded-xl p-6 flex flex-col hover:border-primary/30 transition-all duration-300 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Folder className="w-6 h-6 text-primary" />
                </div>
                <div className="flex items-center gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View on GitHub"
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-muted-foreground hover:text-foreground transition-colors"
                      aria-label="View live demo"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>

              {/* Category Badge */}
              <span className="inline-block w-fit px-2 py-0.5 text-xs font-medium bg-accent/10 text-accent rounded mb-3">
                {project.category}
              </span>

              {/* Content */}
              <h3 className="font-display font-semibold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs bg-secondary/80 text-muted-foreground rounded"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero-outline" size="lg" asChild>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="mr-2" size={18} />
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
