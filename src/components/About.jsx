import { motion } from 'framer-motion'
import { 
  Code2, Database, Cloud, Box, 
  GitBranch, Palette, Layers, Zap,
  Server, Cpu, Globe, Terminal
} from 'lucide-react'

const skills = [
  { name: 'React', icon: Code2 },
  { name: 'Node.js', icon: Server },
  { name: 'TypeScript', icon: Terminal },
  { name: 'Python', icon: Cpu },
  { name: 'PostgreSQL', icon: Database },
  { name: 'MongoDB', icon: Database },
  { name: 'AWS', icon: Cloud },
  { name: 'Docker', icon: Box },
  { name: 'Git', icon: GitBranch },
  { name: 'Tailwind', icon: Palette },
  { name: 'GraphQL', icon: Layers },
  { name: 'Next.js', icon: Globe },
  
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
    }
  }
}

export default function About() {
  return (
    <section id="about" className="min-h-screen py-20 px-6 lg:px-20 relative">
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
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            I'm a passionate Full Stack Developer with expertise in building 
            modern web applications. I love turning complex problems into 
            simple, beautiful solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left - Introduction */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4 text-secondary">
                My Journey
              </h3>
              <p className="text-white/70 leading-relaxed">
                With over 1 year of experience in full-stack development, 
                I've worked with startups and enterprises to build scalable 
                web applications. My expertise spans from designing intuitive 
                user interfaces to architecting robust backend systems.
              </p>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4 text-secondary">
                What I Do
              </h3>
              <ul className="space-y-3">
                {[
                  'Build responsive,高性能 web applications',
                  'Design and implement RESTful APIs',
                  'Database design and optimization',
                  'Cloud architecture and deployment',
                  'Performance optimization',
                  'Code review and mentoring',
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-3 text-white/70"
                  >
                    <span className="w-2 h-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right - Skills Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-6 text-center">
              Technical <span className="text-secondary">Skills</span>
            </h3>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-3 gap-4"
            >
              {skills.map((skill, index) => {
                const Icon = skill.icon
                return (
                  <motion.div
                    key={index}
                    variants={itemVariants}
                    className="glass p-4 rounded-xl flex flex-col items-center gap-2 cursor-pointer group"
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <div className="p-3 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:from-primary/30 group-hover:to-secondary/30 transition-colors">
                      <Icon size={24} className="text-secondary" />
                    </div>
                    <span className="text-sm font-medium text-center">
                      {skill.name}
                    </span>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
