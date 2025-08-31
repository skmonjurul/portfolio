import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="hero" className="pt-16 min-h-[80vh] flex items-center justify-center bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center px-6">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl sm:text-5xl font-extrabold"
        >
          Hi, I'm <span className="text-yellow-300">Your Name</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 text-lg sm:text-xl text-white/90 max-w-2xl mx-auto"
        >
          Software Engineer • Java • Spring Boot • Cloud • DevOps
        </motion.p>
        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          href="#projects"
          className="inline-block mt-8 bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow hover:translate-y-[-2px]"
        >
          View My Work
        </motion.a>
      </div>
    </section>
  )
}
