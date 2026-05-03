import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, Download } from 'lucide-react'

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10
      }
    }
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 lg:px-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating shapes */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              background: `linear-gradient(135deg, rgba(147, 51, 234, ${Math.random() * 0.1 + 0.05}), rgba(236, 72, 153, ${Math.random() * 0.1 + 0.05}))`,
              filter: 'blur(60px)',
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl w-full relative z-10">
        {/* Left Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center lg:text-left"
        >
          <motion.p variants={itemVariants} className="text-secondary font-medium mb-4">
            👋 Hello, I'm
          </motion.p>
          
          <motion.h1 variants={itemVariants} className="text-5xl lg:text-7xl font-bold mb-4">
            <span className="gradient-text">Md Afroj Hussain</span>
          </motion.h1>
          
          <motion.h2 variants={itemVariants} className="text-2xl lg:text-4xl text-white/90 font-semibold mb-6">
            Full Stack Developer
          </motion.h2>
          
          <motion.p variants={itemVariants} className="text-white/60 text-lg mb-8 max-w-xl">
            I build beautiful, performant, and scalable web applications 
            that deliver exceptional user experiences. Let's bring your ideas to life!
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <motion.a
              href="#contact"
              className="glow-button px-8 py-4 rounded-full font-semibold text-white flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Hire Me
              <Mail size={18} />
            </motion.a>
            
            <motion.a
              href="#projects"
              className="glass px-8 py-4 rounded-full font-semibold text-white flex items-center gap-2 hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Projects
              <Download size={18} />
            </motion.a>
          </motion.div>
          
          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex gap-4 justify-center lg:justify-start mt-8">
            {[Github, Linkedin, Twitter, Mail].map((Icon, index) => (
              <motion.a
                key={index}
                href="#"
                className="p-3 glass rounded-full text-white/60 hover:text-white transition-colors"
                whileHover={{ scale: 1.1, y: -3 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={20} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* Right - Animated Orb */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="hidden lg:flex items-center justify-center"
        >
          <div className="relative w-80 h-80">
            {/* Outer rotating ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                border: '2px solid rgba(147, 51, 234, 0.3)',
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Middle rotating ring */}
            <motion.div
              className="absolute inset-4 rounded-full"
              style={{
                border: '2px solid rgba(236, 72, 153, 0.3)',
              }}
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Inner glowing orb */}
            <motion.div
              className="absolute inset-8 rounded-full bg-gradient-to-br from-primary via-secondary to-cyan"
              animate={{
                y: [0, -15, 0],
                boxShadow: [
                  '0 0 60px rgba(147, 51, 234, 0.6)',
                  '0 0 80px rgba(147, 51, 234, 0.8)',
                  '0 0 60px rgba(147, 51, 234, 0.6)',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* Orb face/details */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm" />
              </div>
            </motion.div>
            
            {/* Floating particle circles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-3 h-3 rounded-full bg-primary/60"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: `rotate(${i * 45}deg) translateY(-120px)`,
                }}
                animate={{ scale: [1, 1.5, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 glass rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-secondary rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}
