import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'

const experiences = [
  {
    id: 1,
    role: 'Senior Full Stack Developer',
    company: 'Tech Innovations Inc.',
    location: 'San Francisco, CA',
    period: '2022 - Present',
    description: [
      'Lead a team of 5 developers in building a SaaS platform serving 50,000+ users',
      'Architected and implemented microservices using Node.js and GraphQL',
      'Reduced API response time by 40% through optimization',
      'Implemented CI/CD pipelines reducing deployment time by 60%',
    ],
    tech: ['React', 'Node.js', 'GraphQL', 'AWS', 'Docker'],
  },
  {
    id: 2,
    role: 'Full Stack Developer',
    company: 'StartupXYZ',
    location: 'Remote',
    period: '2020 - 2022',
    description: [
      'Built product from MVP to Series A, serving 10,000+ active users',
      'Developed real-time collaboration features using WebSockets',
      'Integrated third-party APIs and payment systems (Stripe, Twilio)',
      'Mentored junior developers and conducted code reviews',
    ],
    tech: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'TypeScript'],
  },
  {
    id: 3,
    role: 'Frontend Developer',
    company: 'Digital Agency Pro',
    location: 'New York, NY',
    period: '2018 - 2020',
    description: [
      'Developed responsive websites for 20+ clients across various industries',
      'Implemented pixel-perfect designs with smooth animations',
      'Improved website performance scores by an average of 30%',
      'Collaborated closely with designers to bring mockups to life',
    ],
    tech: ['React', 'JavaScript', 'Tailwind CSS', 'GSAP', 'Figma'],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen py-20 px-6 lg:px-20 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            My professional journey through various roles and companies, 
            each contributing to my growth as a developer.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`relative flex flex-col lg:flex-row gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[-5px] lg:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary z-10">
                  <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-50" />
                </div>

                {/* Content Card */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="glass p-6 rounded-2xl ml-4 lg:ml-0 hover:border-primary/30 transition-colors">
                    <div className="flex items-center gap-2 text-sm text-secondary mb-2">
                      <Calendar size={14} />
                      {exp.period}
                    </div>
                    
                    <h3 className="text-xl font-semibold mb-1">
                      {exp.role}
                    </h3>
                    
                    <div className="flex items-center gap-2 text-white/60 text-sm mb-4">
                      <span className="text-primary">{exp.company}</span>
                      <span>•</span>
                      <MapPin size={14} />
                      {exp.location}
                    </div>
                    
                    <ul className="space-y-2 mb-4">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="text-white/70 text-sm flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-secondary mt-2 flex-shrink-0" />
                          {desc}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="flex flex-wrap gap-2">
                      {exp.tech.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs rounded-full bg-white/5 border border-white/10"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
