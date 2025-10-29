"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { CheckCircle, ShieldCheck, Eye, Factory, UserCheck, AlertTriangle, ArrowRight } from "lucide-react"

const QcActivities = () => {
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
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    }
  }

  const qcPoints = [
    {
      icon: ShieldCheck,
      title: "Dual QC Coverage",
      description: "We have QC personnel both in Dhaka & China office who are closely work with all production, marketing & sales people.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: CheckCircle,
      title: "International Quality Standard",
      description: "Our fabric quality standard is 2.8 which maintains all the international requirement of buyer.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Eye,
      title: "In-House Inspection Process",
      description: "When goods reached factory in-house then inspection process start by Dhaka QC personnel & total carton wise fabric point ratio is below 2.8 then there is no problem of delivery of goods.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: UserCheck,
      title: "Comprehensive Monitoring",
      description: "Monitor all the fabric quality like fabric inspection in every shipment of the product & services.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Factory,
      title: "Dedicated QC Team",
      description: "Our QC people are dedicated & strong enough to handle every order consignment.",
      color: "from-amber-500 to-amber-600"
    },
    {
      icon: AlertTriangle,
      title: "Error Minimization Commitment",
      description: "We are very conscious every shipment of goods so error will be minimized & every concern parties will be gainer.",
      color: "from-cyan-500 to-cyan-600"
    }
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
              stroke="url(#qcGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,300 C350,250 550,350 750,300"
              stroke="url(#qcGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="qcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
            <ShieldCheck size={20} className="text-red-300" />
            <span className="font-semibold">Quality Assurance</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            Q.C{" "}
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              ACTIVITIES IN
            </span>
            ZHONGXIN INT'L LTD.
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Rigorous quality control processes across China and Bangladesh ensuring international standards 
            with a dedicated team maintaining fabric quality ratio below 2.8
          </motion.p>
        </motion.div>

        {/* QC Process Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16"
        >
          {qcPoints.map((point, index) => {
            const Icon = point.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 h-full flex flex-col hover:border-white/30 transition-all duration-300">
                  {/* Icon */}
                  <div className={`w-14 h-14 bg-gradient-to-br ${point.color} rounded-xl flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-white mb-3 group-hover:text-red-300 transition-colors">
                      {point.title}
                    </h3>
                    <p className="text-blue-100 leading-relaxed text-sm">
                      {point.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Quality Process Visualization */}
        <motion.div
          className="grid lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {/* China Factory QC */}
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Factory className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">China Factory</h4>
            <p className="text-blue-100 mb-4 text-sm">In-house inspection starts immediately upon goods arrival</p>
            <div className="space-y-2 text-sm text-blue-200">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Production monitoring</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Quality checkpoints</span>
              </div>
            </div>
          </motion.div>

          {/* Dhaka QC Inspection */}
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <Eye className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Dhaka QC Inspection</h4>
            <p className="text-blue-100 mb-4 text-sm">Carton-wise fabric point ratio maintained below 2.8</p>
            <div className="space-y-2 text-sm text-blue-200">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Pre-shipment audit</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Point ratio ≤ 2.8</span>
              </div>
            </div>
          </motion.div>

          {/* Global Delivery */}
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <h4 className="text-xl font-bold text-white mb-3">Global Delivery</h4>
            <p className="text-blue-100 mb-4 text-sm">Error-free shipments with dedicated QC handling</p>
            <div className="space-y-2 text-sm text-blue-200">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Every consignment monitored</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <span>Error minimization</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Quality Standard Badge */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-md text-white px-8 py-6 rounded-2xl border border-white/20">
            <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-1">Quality Standard 2.8</h3>
              <p className="text-blue-100">International Buyer Requirements Met</p>
            </div>
          </div>
        </motion.div>

        {/* QC Process Flow */}
        <motion.div
          className="relative h-48 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative w-full h-24">
              {/* China Start */}
              <motion.div
                className="absolute left-8 top-1/2 -translate-y-1/2 text-center"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Factory className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-bold text-red-300 bg-red-500/20 px-2 py-1 rounded-full">
                  China Factory
                </span>
              </motion.div>

              {/* Connection Line */}
              <div className="absolute left-20 right-20 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-red-500 via-white to-blue-500 rounded-full overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </div>

              {/* Dhaka Inspection */}
              <motion.div
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-bold text-blue-300 bg-blue-500/20 px-2 py-1 rounded-full">
                  Dhaka QC
                </span>
              </motion.div>

              {/* Delivery End */}
              <motion.div
                className="absolute right-8 top-1/2 -translate-y-1/2 text-center"
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-bold text-green-300 bg-green-500/20 px-2 py-1 rounded-full">
                  Global Delivery
                </span>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <motion.div
            className="inline-flex flex-col items-center gap-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8"
            whileHover={{ scale: 1.02 }}
          >
            <h3 className="text-2xl font-bold text-white mb-2">
              Committed to Excellence
            </h3>
            <p className="text-blue-100 max-w-2xl mb-6">
              Our rigorous QC processes ensure every shipment meets international standards and exceeds buyer expectations
            </p>
            <motion.button
              className="group relative bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-red-500/25 transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Request Quality Report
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

export default QcActivities