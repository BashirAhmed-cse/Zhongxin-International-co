"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Building2, Users, Handshake, Globe, Target, Star, Factory, Network, Link2, ArrowRight, MapPin, TrendingUp, Shield, Zap } from "lucide-react"
import { useState } from "react"

const StrategicPartnership = () => {
  const partners = [
    { name: "BABYLON", category: "Customer", region: "Global", since: 2018, projects: 45 },
    { name: "NEWAGE", category: "Customer", region: "Europe", since: 2020, projects: 28 },
    { name: "MULTIFABS", category: "Customer", region: "Asia", since: 2015, projects: 67 },
    { name: "ALDI", category: "Buyer", region: "Global", since: 2019, projects: 89 },
    { name: "LIDL", category: "Buyer", region: "Europe", since: 2021, projects: 34 },
    { name: "SANINBURY", category: "Buyer", region: "UK", since: 2017, projects: 52 },
    { name: "PRIMARK", category: "Buyer", region: "Global", since: 2016, projects: 78 },
    { name: "AMTRANET", category: "Customer", region: "USA", since: 2022, projects: 15 },
    { name: "INTERSTOFF", category: "Customer", region: "Europe", since: 2014, projects: 91 },
    { name: "JEANS FRITZ", category: "Buyer", region: "Europe", since: 2018, projects: 41 },
    { name: "TARGET AUSTRALIA", category: "Buyer", region: "Australia", since: 2020, projects: 29 },
    { name: "MILLENIUM", category: "Customer", region: "Asia", since: 2019, projects: 36 },
    { name: "VISION", category: "Customer", region: "Global", since: 2017, projects: 58 },
    { name: "AKH", category: "Customer", region: "Middle East", since: 2021, projects: 22 },
    { name: "CTC", category: "Customer", region: "Asia", since: 2016, projects: 73 },
    { name: "SEARS", category: "Buyer", region: "USA", since: 2015, projects: 64 },
    { name: "SPRINGFIELD", category: "Customer", region: "Europe", since: 2020, projects: 31 },
    { name: "NEW CONCORD", category: "Customer", region: "USA", since: 2019, projects: 27 },
    { name: "SOUTHEAST", category: "Customer", region: "Asia", since: 2018, projects: 49 },
    { name: "FOUR BROTHERS", category: "Customer", region: "Global", since: 2017, projects: 55 },
    { name: "ECHOTEX", category: "Customer", region: "Europe", since: 2021, projects: 18 },
    { name: "INTIMATE", category: "Customer", region: "Global", since: 2016, projects: 82 },
    { name: "NEWFRONTIER", category: "Customer", region: "USA", since: 2022, projects: 12 },
    { name: "JCPENNY", category: "Buyer", region: "USA", since: 2014, projects: 95 }
  ]

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [activeFilter, setActiveFilter] = useState("All")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      scale: 0.8
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        duration: 0.6
      }
    }
  }

  const customerPartners = partners.filter(p => p.category === "Customer")
  const buyerPartners = partners.filter(p => p.category === "Buyer")
  
  const filteredPartners = activeFilter === "All" 
    ? partners 
    : activeFilter === "Customers" 
      ? customerPartners 
      : buyerPartners

  const regionStats = {
    "Global": partners.filter(p => p.region === "Global").length,
    "Europe": partners.filter(p => p.region === "Europe").length,
    "Asia": partners.filter(p => p.region === "Asia").length,
    "USA": partners.filter(p => p.region === "USA").length,
    "UK": partners.filter(p => p.region === "UK").length,
    "Australia": partners.filter(p => p.region === "Australia").length,
    "Middle East": partners.filter(p => p.region === "Middle East").length
  }

  return (
    <section id="strategic-partnership" className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
        </div>

        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-full blur-xl"
          animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-40 h-40 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-full blur-xl"
          animate={{ y: [0, 20, 0], x: [0, -30, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

     {/* Network Grid Pattern - Most Reliable */}
<div className="absolute inset-0 opacity-15">
  <svg width="100%" height="100%" className="absolute inset-0">
    {/* Horizontal Lines */}
    {[100, 200, 300, 400, 500].map((y, i) => (
      <motion.path
        key={`h-${i}`}
        d={`M50,${y} L750,${y}`}
        stroke="url(#networkGradient)"
        strokeWidth="0.5"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          repeatType: "reverse",
          delay: i * 0.5 
        }}
      />
    ))}
    {/* Vertical Lines */}
    {[100, 200, 300, 400, 500, 600, 700].map((x, i) => (
      <motion.path
        key={`v-${i}`}
        d={`M${x},50 L${x},550`}
        stroke="url(#networkGradient)"
        strokeWidth="0.5"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ 
          duration: 2, 
          repeat: Infinity, 
          repeatType: "reverse",
          delay: i * 0.3 
        }}
      />
    ))}
    <defs>
      <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#dc2626" stopOpacity="0.3" />
        <stop offset="50%" stopColor="#2563eb" stopOpacity="0.3" />
        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.3" />
      </linearGradient>
    </defs>
  </svg>
</div>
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
            <Network size={20} className="text-red-300" />
            <span className="font-semibold">Global Partnership Network</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            GLOBAL
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              PARTNERSHIP NETWORK
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Connecting 24+ global industry leaders through our strategic Dhaka-China operational bridge, 
            delivering excellence across 5 continents with 1000+ successful projects
          </motion.p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          {[
            { label: "Total Partners", value: partners.length, icon: Users, color: "from-red-500 to-red-600" },
            { label: "Global Reach", value: Object.keys(regionStats).length, icon: Globe, color: "from-blue-500 to-blue-600" },
            { label: "Years Active", value: "10+", icon: TrendingUp, color: "from-green-500 to-green-600" },
            { label: "Projects", value: "1000+", icon: Target, color: "from-purple-500 to-purple-600" }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center group hover:border-white/40 transition-all duration-300"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-blue-200 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-2 border border-white/20 inline-flex">
            {["All", "Customers", "Buyers"].map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-gradient-to-r from-red-600 to-blue-600 text-white shadow-lg"
                    : "text-blue-100 hover:text-white hover:bg-white/5"
                }`}
              >
                {filter} {filter === "All" ? `(${partners.length})` : filter === "Customers" ? `(${customerPartners.length})` : `(${buyerPartners.length})`}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Partners Grid */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {filteredPartners.map((partner, index) => (
            <motion.div
              key={partner.name}
              className="group relative"
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -8 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            >
              {/* Main Card */}
              <div className={`bg-white/10 backdrop-blur-md rounded-2xl p-6 border transition-all duration-500 h-full overflow-hidden relative ${
                partner.category === "Customer" 
                  ? "border-red-300/20 hover:border-red-300/40" 
                  : "border-blue-300/20 hover:border-blue-300/40"
              }`}>
                
                {/* Category Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold ${
                  partner.category === "Customer" 
                    ? "bg-red-500/20 text-red-300 border border-red-300/30" 
                    : "bg-blue-500/20 text-blue-300 border border-blue-300/30"
                }`}>
                  {partner.category}
                </div>

                {/* Partner Logo/Icon */}
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
                  partner.category === "Customer" 
                    ? "bg-red-500/20 border border-red-300/30" 
                    : "bg-blue-500/20 border border-blue-300/30"
                }`}>
                  {partner.category === "Customer" ? (
                    <Factory className="w-8 h-8 text-red-300" />
                  ) : (
                    <Building2 className="w-8 h-8 text-blue-300" />
                  )}
                </div>

                {/* Partner Info */}
                <h3 className={`text-lg font-bold mb-2 transition-colors ${
                  partner.category === "Customer" 
                    ? "text-red-300 group-hover:text-red-200" 
                    : "text-blue-300 group-hover:text-blue-200"
                }`}>
                  {partner.name}
                </h3>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-blue-100">
                    <MapPin className="w-4 h-4" />
                    <span>{partner.region}</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-200">
                    <TrendingUp className="w-4 h-4" />
                    <span>Since {partner.since}</span>
                  </div>
                  <div className="flex items-center gap-2 text-blue-200">
                    <Target className="w-4 h-4" />
                    <span>{partner.projects} projects</span>
                  </div>
                </div>

                {/* Hover Effect */}
                <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ${
                  partner.category === "Customer" 
                    ? "bg-gradient-to-br from-red-500/5 to-transparent" 
                    : "bg-gradient-to-br from-blue-500/5 to-transparent"
                }`} />
              </div>

              {/* Connection Dot */}
              <motion.div
                className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${
                  partner.category === "Customer" ? "bg-red-400" : "bg-blue-400"
                } opacity-0 group-hover:opacity-100 shadow-lg`}
                animate={{
                  scale: [1, 1.5, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Global Network Visualization */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 mb-12"
          initial={{ opacity: 0, y: 80 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Network Info */}
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-white mb-6">Strategic Operational Bridge</h3>
              
              {[
                { 
                  icon: Zap, 
                  title: "Real-time Coordination", 
                  description: "Seamless communication between Dhaka marketing and China manufacturing",
                  color: "from-yellow-500 to-orange-500"
                },
                { 
                  icon: Shield, 
                  title: "Quality Assurance", 
                  description: "Dual-location quality control ensuring premium standards",
                  color: "from-green-500 to-emerald-500"
                },
                { 
                  icon: TrendingUp, 
                  title: "Scalable Operations", 
                  description: "Flexible manufacturing capacity to meet global demand",
                  color: "from-purple-500 to-indigo-500"
                }
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-xl border border-white/10"
                  whileHover={{ scale: 1.02, x: 10 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">{feature.title}</h4>
                    <p className="text-blue-100 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Network Map */}
            <div className="relative h-64 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-2xl border border-white/10 p-6">
              <div className="absolute inset-6 flex items-center justify-center">
                <div className="relative w-full h-32">
                  {/* Dhaka Node */}
                  <motion.div
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-center z-10"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg border border-red-300/30">
                      <Building2 className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs font-bold text-red-300 bg-red-500/20 px-3 py-1 rounded-full border border-red-300/30">
                      Dhaka HQ
                    </span>
                  </motion.div>

                  {/* Connection Flow */}
                  <div className="absolute left-20 right-20 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-red-500 via-white to-blue-500 rounded-full overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent"
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    />
                  </div>

                  {/* China Node */}
                  <motion.div
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-center z-10"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-2 shadow-lg border border-blue-300/30">
                      <Factory className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs font-bold text-blue-300 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-300/30">
                      China Mills
                    </span>
                  </motion.div>

                  {/* Floating Connection Dots */}
                  {[...Array(5)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-white rounded-full"
                      style={{
                        left: `${20 + (i * 15)}%`,
                        top: '50%',
                      }}
                      animate={{
                        y: [0, -10, 0],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.6,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 1.4, duration: 0.8 }}
        >
          <div className="bg-gradient-to-r from-red-500/10 to-blue-500/10 backdrop-blur-md border border-white/20 rounded-3xl p-12 text-center">
            <motion.div
              className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/30 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Handshake className="w-6 h-6 text-red-300" />
              <span className="font-bold">Ready to Partner With Us?</span>
            </motion.div>
            
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Join Our Network of Global Leaders
            </h3>
            
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
              Leverage our strategic Dhaka-China operational bridge for seamless textile manufacturing and global distribution
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="group relative bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-red-500/25 transition-all duration-300 overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start Partnership
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                </span>
              </motion.button>
              
             
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default StrategicPartnership