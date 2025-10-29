"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Leaf, Recycle, ShieldCheck, Globe, Award, CheckCircle, ArrowRight } from "lucide-react"

const OurSustainableProduct = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 14 }
    }
  }

  const certs = [
    { name: "GOTS", icon: Leaf, color: "from-green-500 to-green-600", description: "Global Organic Textile Standard" },
    { name: "OCS Blended", icon: ShieldCheck, color: "from-blue-500 to-blue-600", description: "Organic Content Standard" },
    { name: "OCS 100", icon: Award, color: "from-red-500 to-red-600", description: "100% Organic Certified" },
    { name: "GRS", icon: Recycle, color: "from-purple-500 to-purple-600", description: "Global Recycled Standard" },
    { name: "RCS Blended", icon: Globe, color: "from-amber-500 to-amber-600", description: "Recycled Claim Standard" },
    { name: "RCS 100", icon: CheckCircle, color: "from-cyan-500 to-cyan-600", description: "100% Recycled Content" },
  ]

  const fabrics = [
    "/sustainable/1.png",
    "/sustainable/2.png",
    "/sustainable/3.png",
    "/sustainable/4.png",
    "/sustainable/5.png",
    "/sustainable/6.png",
    "/sustainable/7.png",
    "/sustainable/8.png",
  ]

  return (
    <section className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
      {/* Background Elements - Matching Your Theme */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
        </div>

        {/* Floating Elements */}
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

        {/* Connection Lines */}
        <div className="absolute inset-0 opacity-30">
          <svg width="100%" height="100%" className="absolute inset-0">
            <motion.path
              d="M100,100 C300,50 500,150 700,100"
              stroke="url(#sustainableGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,300 C350,250 550,350 750,300"
              stroke="url(#sustainableGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="sustainableGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
        {/* Header */}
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
            <Leaf size={20} className="text-green-300" />
            <span className="font-semibold">Eco-Friendly Manufacturing</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            OUR
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              SUSTAINABLE PRODUCTS
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Committed to environmental responsibility with certified organic and recycled fabrics 
            that meet global sustainability standards
          </motion.p>
        </motion.div>

        {/* Certifications Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16"
        >
          {certs.map((cert, i) => {
            const Icon = cert.icon
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 hover:border-white/30 transition-all duration-300 h-full text-center">
                  <div className={`w-14 h-14 bg-gradient-to-br ${cert.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-sm mb-1 group-hover:text-green-300 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-blue-200 text-xs">
                    {cert.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Organic Cotton & Fabric Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-12 mb-16"
        >
          {/* Organic Cotton Highlight */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 max-w-md text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-300/30">
                <Leaf className="w-10 h-10 text-green-300" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-2">
                ORGANIC COTTON
              </h3>
              <p className="text-blue-100 font-semibold text-lg">
                100% CERTIFIED SUSTAINABLE
              </p>
              <div className="mt-4 flex items-center justify-center gap-2 text-green-300">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">GOTS & OCS Certified</span>
              </div>
            </div>
          </motion.div>

          {/* Fabric Swatches Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {fabrics.map((src, i) => (
              <motion.div
                key={i}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group cursor-pointer"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden border border-white/20 h-32 md:h-40 relative">
                  <img
                    src={src}
                    alt={`Sustainable fabric ${i + 1}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-green-500/80 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
                      Eco-Friendly
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Sustainability Commitment */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 md:p-12 mb-12"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="text-center max-w-4xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              COMMITTED TO SUSTAINABLE MANUFACTURING
            </h3>
            <p className="text-lg text-blue-100 mb-8 leading-relaxed">
              We integrate eco-friendly practices throughout our supply chain, from organic farming 
              to water-saving dyeing processes and recycled materials
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Leaf, label: "Organic Materials", value: "100% Certified" },
                { icon: Recycle, label: "Recycled Content", value: "Up to 100%" },
                { icon: Globe, label: "Global Standards", value: "6+ Certifications" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <item.icon className="w-8 h-8 text-green-300 mx-auto mb-2" />
                  <div className="text-white font-bold text-lg">{item.value}</div>
                  <div className="text-blue-200 text-sm">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <motion.div
            className="inline-flex flex-col items-center gap-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Go Green with Our Sustainable Fabrics
            </h3>
            <p className="text-blue-100 max-w-2xl mb-6">
              Choose eco-friendly textiles that align with your brand's sustainability goals
            </p>
            <motion.button
              className="group relative bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-green-500/25 transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Sustainable Range
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default OurSustainableProduct