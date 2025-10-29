"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Heart, GraduationCap, Stethoscope, Accessibility, Users, Globe, ArrowRight } from "lucide-react"
import { useState } from "react"

const CsrSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [hoveredCard, setHoveredCard] = useState(null)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.4 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  }

  const csrPoints = [
    {
      icon: Heart,
      title: "Society & Company Welfare",
      description: "Involve ourselves for the betterment of not only company but for the society welfare.",
      color: "from-red-500 to-pink-600",
      bgColor: "from-red-500/20 to-pink-600/20"
    },
    {
      icon: GraduationCap,
      title: "Education Support",
      description: "Helping poor family's children for educational support.",
      color: "from-blue-500 to-cyan-600",
      bgColor: "from-blue-500/20 to-cyan-600/20"
    },
    {
      icon: Stethoscope,
      title: "Medical Aid",
      description: "Giving money for medical treatment of underprivileged children.",
      color: "from-green-500 to-emerald-600",
      bgColor: "from-green-500/20 to-emerald-600/20"
    },
    {
      icon: Accessibility,
      title: "Mobility Support",
      description: "Wheelchair distribution for disabled children.",
      color: "from-purple-500 to-indigo-600",
      bgColor: "from-purple-500/20 to-indigo-600/20"
    }
  ]

  return (
    <section className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
      {/* Background Elements - Exact Same as Certificates */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
        </div>

        {/* Floating Elements - Updated Colors */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-full blur-xl"
          animate={{
            y: [0, -20, 0],
            x: [0, 20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-full blur-xl"
          animate={{
            y: [0, 20, 0],
            x: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Connection Lines - Updated Colors */}
        <div className="absolute inset-0 opacity-30">
          <svg width="100%" height="100%" className="absolute inset-0">
            <motion.path
              d="M100,200 C300,150 500,250 700,200"
              stroke="url(#csrGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,400 C350,350 550,450 750,400"
              stroke="url(#csrGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="csrGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#dc2626" stopOpacity="0.6" />
                <stop offset="50%" stopColor="#2563eb" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.6" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Shimmer Effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12"
          animate={{
            x: ["-100%", "200%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            repeatDelay: 5
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header - Updated Colors */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 80 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/20 mb-8"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Heart size={20} className="text-red-300" />
            <span className="font-semibold">Corporate Social Responsibility</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              CSR INITIATIVES
            </span>
          </motion.h2>
          
          <motion.div 
            className="flex flex-col md:flex-row items-center justify-center gap-8 mt-12"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <motion.p 
              className="text-xl text-blue-100 max-w-2xl text-center leading-relaxed"
            >
              Committed to creating positive social impact through education, healthcare, 
              and community welfare programs
            </motion.p>
            
            <motion.div
              className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 shadow-xl"
              whileHover={{ scale: 1.05, rotate: 2 }}
            >
              <div className="relative w-20 h-20 md:w-24 md:h-24">
                <img
                  src="/corporate_socity_logo.png"
                  alt="Corporate Society Logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* CSR Initiatives Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-8 mb-16"
        >
          {csrPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                onHoverStart={() => setHoveredCard(index)}
                onHoverEnd={() => setHoveredCard(null)}
                className="group relative"
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${point.bgColor} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                
                <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl h-full flex flex-col hover:border-white/40 transition-all duration-300 overflow-hidden">
                  {/* Icon with Enhanced Animation */}
                  <motion.div 
                    className={`w-16 h-16 bg-gradient-to-br ${point.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg relative z-10`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300, damping: 10 }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 relative z-10">
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-red-300 transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-blue-100 leading-relaxed text-base">
                      {point.description}
                    </p>
                  </div>

                  {/* Hover Arrow */}
                  <motion.div
                    className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    animate={{ x: hoveredCard === index ? [0, 5, 0] : 0 }}
                    transition={{ duration: 1, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Impact Stats */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {[
            { icon: GraduationCap, count: "100+", label: "Students Supported", color: "from-blue-500 to-cyan-600" },
            { icon: Stethoscope, count: "50+", label: "Medical Treatments Funded", color: "from-green-500 to-emerald-600" },
            { icon: Accessibility, count: "30+", label: "Wheelchairs Distributed", color: "from-purple-500 to-indigo-600" }
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 text-center hover:border-white/40 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-3xl font-bold text-white mb-2">{stat.count}</h4>
              <p className="text-blue-100 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CSR Commitment Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="inline-flex flex-col items-center gap-6 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl max-w-2xl hover:border-white/40 transition-all duration-300">
            <motion.div 
              className="w-24 h-24 bg-gradient-to-br from-red-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Heart className="w-12 h-12 text-white" />
            </motion.div>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Committed to Social Good
            </h3>
            <p className="text-blue-100 text-center max-w-xl leading-relaxed">
              At Zhongxin International Ltd., we believe in giving back to the community that supports us. 
              Our CSR initiatives focus on education, healthcare, and mobility for underprivileged children.
            </p>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.button
            className="group relative bg-gradient-to-r from-red-600 to-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-red-500/40 transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <span className="relative z-10 flex items-center gap-3">
              Learn More About Our CSR
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Users className="w-5 h-5" />
              </motion.div>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default CsrSection