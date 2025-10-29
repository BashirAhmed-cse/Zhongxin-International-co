"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Phone, Mail, MapPin, Globe, Clock, User, Building2, HeadphonesIcon } from "lucide-react"

const CustomerSupport = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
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

  const offices = [
    {
      name: "Bangladesh Office",
      color: "from-green-500 to-emerald-600",
      bgColor: "from-green-500/20 to-emerald-600/20",
      icon: Building2,
      address: "38 Sonargoan Janapath (SBDL Padma Nagar)\nSector-11, Uttara, Dhaka-1230.",
      email: "info@zhongxinintl.com",
      tel: "88-02-48957263",
      contactPerson: "Rashedul Islam Rashed",
      title: "Asst. Marketing Manager",
      tel2: "88-02-8957264",
      cell: "+88 01735105927",
      email2: "rased@zhongxinintl.com"
    },
    {
      name: "Hong Kong Office",
      color: "from-blue-500 to-cyan-600",
      bgColor: "from-blue-500/20 to-cyan-600/20",
      icon: Building2,
      address: "Flat-D1(11th Floor), Tsim Sha Tsui Mansion,\n83-97 North Road, Tsim Sha Tsui, Kowloon.",
      tel: "00852-31722553",
      fax: "00852-22935509"
    },
    {
      name: "China Office",
      color: "from-red-500 to-rose-600",
      bgColor: "from-red-500/20 to-rose-600/20",
      icon: Building2,
      address: "Qiang Sheng Building, Room-2003 (20th Floor),\n145 Fujian Road, Pudong, Shanghai.",
      tel: "0086-21-50899795, 50899761",
      fax: "00862150899762",
      email: "zhongyoushanghai@vip.163.com"
    }
  ]

  return (
    <section className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
      {/* Background Elements - Matching Certificate Theme */}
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
              d="M100,200 C300,150 500,250 700,200"
              stroke="url(#supportGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,400 C350,350 550,450 750,400"
              stroke="url(#supportGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="supportGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
        {/* Header - Updated to Match Certificate Style */}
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
            <HeadphonesIcon size={20} className="text-red-300" />
            <span className="font-semibold">Global Customer Support</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              OUR GLOBAL PRESENCE
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Reach out to our dedicated teams across Bangladesh, Hong Kong, and China for 
            comprehensive support and personalized service
          </motion.p>
        </motion.div>

        {/* Office Cards - Updated Design */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-3 gap-8 mb-16"
        >
          {offices.map((office, index) => {
            const Icon = office.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group relative"
              >
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${office.bgColor} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                
                <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl h-full flex flex-col hover:border-white/40 transition-all duration-300 overflow-hidden">
                  {/* Office Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <motion.div 
                      className={`w-16 h-16 bg-gradient-to-br ${office.color} rounded-2xl flex items-center justify-center shadow-lg relative z-10`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300, damping: 10 }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold text-white group-hover:text-red-300 transition-colors">
                        {office.name}
                      </h3>
                    </div>
                  </div>

                  {/* Address */}
                  <div className="mb-6 relative z-10">
                    <div className="flex items-start gap-3 text-blue-100">
                      <MapPin className="w-5 h-5 text-red-300 mt-1 flex-shrink-0" />
                      <p className="text-sm leading-relaxed whitespace-pre-line">
                        {office.address}
                      </p>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-3 text-sm relative z-10">
                    {office.email && (
                      <div className="flex items-center gap-3 group/item">
                        <Mail className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                        <span className="text-blue-100 group-hover/item:text-white transition-colors">
                          {office.email}
                        </span>
                      </div>
                    )}

                    {office.tel && (
                      <div className="flex items-center gap-3 group/item">
                        <Phone className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                        <span className="text-blue-100 group-hover/item:text-white transition-colors">
                          Tel: {office.tel}
                        </span>
                      </div>
                    )}

                    {office.fax && (
                      <div className="flex items-center gap-3 group/item">
                        <Phone className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                        <span className="text-blue-100 group-hover/item:text-white transition-colors">
                          Fax: {office.fax}
                        </span>
                      </div>
                    )}

                    {/* Bangladesh Contact Person */}
                    {office.contactPerson && (
                      <div className="pt-4 mt-4 border-t border-white/10">
                        <div className="flex items-center gap-3 mb-3 group/item">
                          <User className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                          <div>
                            <p className="font-medium text-white">{office.contactPerson}</p>
                            <p className="text-xs text-blue-200">{office.title}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 group/item">
                          <Phone className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                          <span className="text-blue-100 text-xs group-hover/item:text-white transition-colors">
                            Tel: {office.tel2} | Cell: {office.cell}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 group/item">
                          <Mail className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                          <span className="text-blue-100 text-xs group-hover/item:text-white transition-colors">
                            {office.email2}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Global Support Badge - Updated */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-6 bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl hover:border-white/40 transition-all duration-300 max-w-2xl mx-auto">
            <motion.div 
              className="w-20 h-20 bg-gradient-to-br from-red-500 to-blue-600 rounded-full flex items-center justify-center shadow-lg"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Globe className="w-10 h-10 text-white" />
            </motion.div>
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">24/7 Global Support</h3>
              <p className="text-blue-100 leading-relaxed">
                Professional assistance available across all time zones from our offices in 
                Bangladesh, Hong Kong, and China
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA - Updated */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.button
            className="group relative bg-gradient-to-r from-red-600 to-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-red-500/40 transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <span className="relative z-10 flex items-center gap-3">
              Get in Touch Now
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Phone className="w-5 h-5" />
              </motion.div>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default CustomerSupport