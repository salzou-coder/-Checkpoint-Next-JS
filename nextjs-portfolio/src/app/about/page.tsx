import { FaReact, FaNode, FaDatabase, FaGitAlt } from "react-icons/fa";
import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMongodb,
} from "react-icons/si";

export const metadata = {
  title: "About Me | My Portfolio",
  description: "Learn more about my skills and experience",
};

export default function About() {
  const skills = [
    { name: "React", icon: <FaReact />, color: "text-blue-500" },
    { name: "Next.js", icon: <SiNextdotjs />, color: "text-gray-900" },
    { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-600" },
    { name: "Node.js", icon: <FaNode />, color: "text-green-600" },
    { name: "Tailwind", icon: <SiTailwindcss />, color: "text-cyan-500" },
    { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
    { name: "Git", icon: <FaGitAlt />, color: "text-orange-600" },
    { name: "SQL", icon: <FaDatabase />, color: "text-blue-700" },
  ];

  return (
    <div className="mt-20">
      <section className="section-padding bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container-custom">
          <h1 className="text-5xl font-bold text-center mb-12 gradient-text">
            About Me
          </h1>
          <div className="max-w-3xl mx-auto">
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              I'm a passionate Full Stack Developer with over 4 years of
              experience in creating modern web applications. I specialize in
              React, Next.js, and TypeScript.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              My goal is to build applications that not only look great but also
              provide exceptional user experiences. I'm constantly learning new
              technologies and best practices.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              When I'm not coding, you can find me contributing to open-source
              projects or writing technical blogs.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            Technical Skills
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {skills.map((skill) => (
              <div key={skill.name} className="card text-center">
                <div
                  className={`text-6xl mb-4 flex justify-center ${skill.color}`}
                >
                  {skill.icon}
                </div>
                <h3 className="text-xl font-semibold">{skill.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-4 gap-8 text-center max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-5xl font-bold gradient-text mb-2">4+</h3>
              <p className="text-gray-600">Years Experience</p>
            </div>
            <div className="card">
              <h3 className="text-5xl font-bold gradient-text mb-2">50+</h3>
              <p className="text-gray-600">Projects</p>
            </div>
            <div className="card">
              <h3 className="text-5xl font-bold gradient-text mb-2">30+</h3>
              <p className="text-gray-600">Clients</p>
            </div>
            <div className="card">
              <h3 className="text-5xl font-bold gradient-text mb-2">100%</h3>
              <p className="text-gray-600">Satisfaction</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
