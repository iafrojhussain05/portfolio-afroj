import { motion } from 'framer-motion'
import { Heart, Code2 } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-12 px-6 lg:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-2 text-white/60">
            <span>© {currentYear} Your Name. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-2 text-white/60">
            <span>Built with</span>
            <motion.div
              className="flex items-center gap-1 text-secondary"
              animate={{ 
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 1,
                repeat: Infinity,
                repeatDelay: 1
              }}
            >
              <Heart size={16} fill="currentColor" />
            </motion.div>
            <span className="flex items-center gap-1">
              using <Code2 size={16} className="text-primary" /> React
            </span>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-white/60 hover:text-white transition-colors text-sm"
            >
              Terms
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
