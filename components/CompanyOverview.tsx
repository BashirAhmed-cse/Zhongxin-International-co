"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { Users, Target, Eye, Award, Shield, Star, TrendingUp, Heart, Globe, Box } from 'lucide-react'

const CompanyOverview = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        duration: 0.8
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  }

  const overviewData = [
    {
      icon: Users,
      title: "OUR PEOPLE",
      description: "MORE THAN 60 PEOPLE SUCCESSFULLY CARRY OUT BUSINESS OVER THE YEARS. THEY ARE EFFICIENT & SKILLED & RESPONSIBLE TO SATISFY BUYER AS WELL AS CUSTOMER REQUIREMENT. WE NEVER COMPROMISE WITH QUALITY OF PRODUCT.",
      stats: "60+ Professionals",
      color: "from-red-300 to-red-400",
      iconColor: "text-red-300",
      bgColor: "from-red-500/10 to-red-600/10",
      borderColor: "border-red-300/30"
    },
    {
      icon: Target,
      title: "OUR VISION",
      description: "BECOME THE MOST TRUSTED AND COMMITTED INDENTING HOUSE BY PROVIDING THE BEST QUALITY AND SERVICE AS PER OUR VALUABLE BUYER.",
      stats: "Trust & Commitment",
      color: "from-blue-300 to-blue-400",
      iconColor: "text-blue-300",
      bgColor: "from-blue-500/10 to-blue-600/10",
      borderColor: "border-blue-300/30"
    },
    {
      icon: Eye,
      title: "OUR MISSION",
      description: "COMMITMENT TO ENHANCE THE VALUE OF OUR CLIENT'S AND OUR CUSTOMERS WITH UTMOST INTEGRITY AND TO ATTAIN LEADERSHIP IN MARKET SHARE, CUSTOMER TRUST AND SATISFACTION AS WELL AS ENSURE THE QUALITY TO BUYER.",
      stats: "Excellence & Integrity",
      color: "from-white to-blue-300",
      iconColor: "text-white",
      bgColor: "from-purple-500/10 to-blue-600/10",
      borderColor: "border-white/30"
    }
  ]

  const additionalSections = [
    {
      icon: Globe,
      title: "OUR OBJECTIVE",
      description: "TO BECOME THE LEADING POSITION AMONG THE CHINESE SUPPLIER IN BANGLADESH WITH FULFILLING OUR CUSTOMER DEMAND. TO ESTABLISH THEMSELVES AS A POTENTIAL SUPPLIER AROUND THE WORLD. TO DEVELOP OUR POSITION IN TERMS OF QUALITY, PRICE & DELIVERY ISSUE.",
      stats: "Global Leadership",
      color: "from-green-300 to-green-400",
      iconColor: "text-green-300",
      bgColor: "from-green-500/10 to-green-600/10",
      borderColor: "border-green-300/30"
    },
    {
      icon: Box,
      title: "OUR CORE BUSINESS",
      description: "WOVEN FABRIC IN ALL TYPES OF YARN DYED ITEMS LIKE COTTON, CVC, TC, FLANNEL, LINEN, LINEN-COTTON, LINEN-VISCOSE, TWILL, RAYON/VISCOSE ETC. BESIDES WE CAN SUPPLY ALL KINDS OF LADIES ITEMS LIKE POLYESTER, CHIFFON, GEORGETTE, TAFFETA & MICROFIBER FABRIC ALSO WE CAN SUPPLY.",
      stats: "Comprehensive Range",
      color: "from-yellow-300 to-yellow-400",
      iconColor: "text-yellow-300",
      bgColor: "from-yellow-500/10 to-yellow-600/10",
      borderColor: "border-yellow-300/30"
    }
  ]

  const values = [
    { icon: Shield, text: "Quality Assurance", color: "text-green-300" },
    { icon: Star, text: "Customer Satisfaction", color: "text-yellow-300" },
    { icon: TrendingUp, text: "Market Leadership", color: "text-blue-300" },
    { icon: Heart, text: "Integrity & Trust", color: "text-red-300" },
    { icon: Globe, text: "Global Reach", color: "text-purple-300" },
    { icon: Box, text: "Product Diversity", color: "text-indigo-300" }
  ]

  const fabricTypes = [
    "COTTON", "CVC", "TC", "FLANNEL", "LINEN", 
    "LINEN-COTTON", "LINEN-VISCOSE", "TWILL", 
    "RAYON/VISCOSE", "POLYESTER", "CHIFFON", 
    "GEORGETTE", "TAFFETA", "MICROFIBER"
  ]

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
      {/* Background Elements - EXACTLY like Hero */}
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
              stroke="url(#overviewGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,300 C350,250 550,350 750,300"
              stroke="url(#overviewGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="overviewGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-white px-4 py-3 rounded-full border border-white/20 mb-6"
            variants={itemVariants}
          >
            <Award size={18} className="text-red-300" />
            <span className="font-semibold">Since 1992 • Woven Fabric Specialist</span>
          </motion.div>

          <motion.h2
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            COMPANY
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              OVERVIEW
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Three decades of excellence in woven fabric manufacturing, driven by our people, vision, and unwavering commitment to quality.
          </motion.p>
        </motion.div>

        {/* Core Values Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {overviewData.map((item, index) => (
            <motion.div
              key={index}
              className="group"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 h-full flex flex-col transition-all duration-300 hover:border-white/30 hover:shadow-2xl">
                {/* Icon */}
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-br ${item.bgColor} rounded-2xl flex items-center justify-center border ${item.borderColor} mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                </motion.div>

                {/* Title */}
                <h3 className={`text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-4`}>
                  {item.title}
                </h3>

                {/* Stats Badge */}
                <div className="inline-flex items-center gap-2 bg-black/30 rounded-full px-4 py-2 border border-white/10 mb-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold text-white">{item.stats}</span>
                </div>

                {/* Description */}
                <p className="text-blue-100 leading-relaxed flex-1 text-sm">
                  {item.description}
                </p>

                {/* Decorative Element */}
                <motion.div 
                  className={`w-full h-1 bg-gradient-to-r ${item.color} rounded-full mt-6 opacity-50`}
                  whileHover={{ scaleX: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Sections - Objective & Core Business */}
        <motion.div
          className="grid md:grid-cols-2 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {additionalSections.map((item, index) => (
            <motion.div
              key={index}
              className="group"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 h-full flex flex-col transition-all duration-300 hover:border-white/30 hover:shadow-2xl">
                {/* Icon */}
                <motion.div 
                  className={`w-16 h-16 bg-gradient-to-br ${item.bgColor} rounded-2xl flex items-center justify-center border ${item.borderColor} mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  <item.icon className={`w-8 h-8 ${item.iconColor}`} />
                </motion.div>

                {/* Title */}
                <h3 className={`text-2xl font-bold bg-gradient-to-r ${item.color} bg-clip-text text-transparent mb-4`}>
                  {item.title}
                </h3>

                {/* Stats Badge */}
                <div className="inline-flex items-center gap-2 bg-black/30 rounded-full px-4 py-2 border border-white/10 mb-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-semibold text-white">{item.stats}</span>
                </div>

                {/* Description */}
                <p className="text-blue-100 leading-relaxed flex-1 text-sm">
                  {item.description}
                </p>

                {/* Decorative Element */}
                <motion.div 
                  className={`w-full h-1 bg-gradient-to-r ${item.color} rounded-full mt-6 opacity-50`}
                  whileHover={{ scaleX: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Fabric Types Grid */}
        <motion.div
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8">
            <h3 className="text-2xl font-bold text-white text-center mb-8">
              Our Fabric Range
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3">
              {fabricTypes.map((fabric, index) => (
                <motion.div
                  key={index}
                  className="bg-black/30 rounded-xl p-3 border border-white/10 text-center group hover:border-red-300/30 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-blue-100 text-xs font-medium group-hover:text-white transition-colors">
                    {fabric}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Core Values Footer */}
        <motion.div
          className="text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 mb-12"
            variants={itemVariants}
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="flex items-center gap-3 text-white group"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <value.icon className={`w-5 h-5 ${value.color} group-hover:scale-110 transition-transform`} />
                <span className="font-semibold text-sm">{value.text}</span>
              </motion.div>
            ))}
          </motion.div>

          {/* Company Legacy */}
          <motion.div
            className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8 max-w-4xl mx-auto"
            variants={itemVariants}
          >
            <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">30+</div>
                <div className="text-blue-200 text-sm">Years Experience</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">60+</div>
                <div className="text-blue-200 text-sm">Team Members</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">$50M+</div>
                <div className="text-blue-200 text-sm">Annual Turnover</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">100%</div>
                <div className="text-blue-200 text-sm">Quality Commitment</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default CompanyOverview