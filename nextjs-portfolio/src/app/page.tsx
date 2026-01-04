import Link from "next/link";
import { FaCode, FaLaptopCode, FaMobile, FaArrowRight } from "react-icons/fa";

export default function Home() {
  return (
    <div className="mt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fadeIn">
              Hi, I'm <span className="gradient-text">Your Name</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-700 mb-6">
              Full Stack Web Developer
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Passionate about creating beautiful, functional, and user-friendly
              websites. Specialized in React, Next.js, and modern web
              technologies.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/projects"
                className="btn-primary inline-flex items-center gap-2"
              >
                View My Work
                <FaArrowRight />
              </Link>
              <Link href="/contact" className="btn-secondary">
                Get In Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section-padding">
        <div className="container-custom">
          <h2 className="text-4xl font-bold text-center mb-12 gradient-text">
            What I Do
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card text-center">
              <div className="text-5xl text-blue-600 mb-4 flex justify-center">
                <FaCode />
              </div>
              <h3 className="text-2xl font-bold mb-4">Web Development</h3>
              <p className="text-gray-600">
                Building responsive and performant web applications using modern
                frameworks and best practices.
              </p>
            </div>

            <div className="card text-center">
              <div className="text-5xl text-purple-600 mb-4 flex justify-center">
                <FaLaptopCode />
              </div>
              <h3 className="text-2xl font-bold mb-4">Frontend Design</h3>
              <p className="text-gray-600">
                Creating beautiful user interfaces with attention to detail and
                great user experience.
              </p>
            </div>

            <div className="card text-center">
              <div className="text-5xl text-pink-600 mb-4 flex justify-center">
                <FaMobile />
              </div>
              <h3 className="text-2xl font-bold mb-4">Responsive Design</h3>
              <p className="text-gray-600">
                Ensuring seamless experience across all devices from mobile to
                desktop.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container-custom text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let's Work Together
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            I'm always open to discussing new projects and opportunities.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-blue-600 font-bold py-4 px-8 rounded-lg hover:bg-gray-100 transition-all"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
}
