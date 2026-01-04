import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export const metadata = {
  title: "Projects | My Portfolio",
  description: "Explore my portfolio projects",
};

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description:
        "Full-featured e-commerce with payment integration and admin dashboard.",
      technologies: ["Next.js", "TypeScript", "Stripe", "MongoDB"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 2,
      title: "Social Media Dashboard",
      description: "Real-time analytics dashboard with data visualization.",
      technologies: ["React", "Node.js", "Chart.js", "PostgreSQL"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 3,
      title: "Task Management App",
      description:
        "Collaborative task manager with drag-and-drop functionality.",
      technologies: ["Next.js", "Tailwind", "Supabase"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 4,
      title: "Weather App",
      description: "Beautiful weather application with 7-day forecasts.",
      technologies: ["React", "OpenWeather API", "CSS"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "Modern blog with markdown support and SEO optimization.",
      technologies: ["Next.js", "MDX", "Prisma"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
    {
      id: 6,
      title: "Portfolio Website",
      description: "Responsive portfolio showcasing projects and skills.",
      technologies: ["Next.js", "Tailwind", "Framer"],
      github: "https://github.com",
      demo: "https://demo.com",
    },
  ];

  return (
    <div className="mt-20">
      <section className="section-padding bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container-custom text-center">
          <h1 className="text-5xl font-bold mb-6 gradient-text">My Projects</h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Here are some of my recent projects showcasing my skills in web
            development and design.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div key={project.id} className="card group">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg mb-4 flex items-center justify-center text-white text-4xl font-bold">
                  {project.id}
                </div>

                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    <FaGithub size={24} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    <FaExternalLinkAlt size={24} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
