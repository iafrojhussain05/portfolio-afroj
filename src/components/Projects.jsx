import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-featured online shopping platform with cart management, payment integration, and real-time inventory tracking.',
    image: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe', 'AWS'],
    demo: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'AI Dashboard',
    description: 'An intelligent analytics dashboard with machine learning predictions, interactive charts, and automated reporting features.',
    image: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    tech: ['Next.js', 'Python', 'TensorFlow', 'D3.js', 'MongoDB'],
    demo: '#',
    github: '#',
  },
  {
    id: 3,
    title: 'Real-Time Chat App',
    description: 'A modern messaging application with group chats, file sharing, end-to-end encryption, and real-time notifications.',
    image: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    tech: ['React', 'Socket.io', 'Express', 'Redis', 'WebRTC'],
    demo: '#',
    github: '#',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen py-20 px-6 lg:px-20 relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A selection of projects I've worked on, showcasing my skills 
            in building modern web applications.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-2xl overflow-hidden group cursor-pointer"
              whileHover={{ y: -10 }}
            >
              {/* Project Image */}
              <div
                className="h-48 relative overflow-hidden"
                style={{ background: project.image }}
              >
                <motion.div
                  className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors"
                  whileHover={{ opacity: 1 }}
                />
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <motion.a
                    href={project.demo}
                    className="p-3 glass rounded-full text-white"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink size={20} />
                  </motion.a>
                  <motion.a
                    href={project.github}
                    className="p-3 glass rounded-full text-white"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Github size={20} />
                  </motion.a>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-secondary transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 text-xs rounded-md bg-white/5 border border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-secondary hover:text-white transition-colors"
          >
            View More Projects
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
