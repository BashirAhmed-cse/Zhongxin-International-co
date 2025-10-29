"use client"
import React from 'react'
import { Button } from './ui/button'
import { ArrowRight, Play, Award, Users, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        duration: 0.6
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

  const floatingAnimation = {
    y: [0, -15, 0],
    transition: {
      duration: 5,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 py-16 md:py-20 lg:py-24">
      {/* Professional Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900">
        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-10 md:opacity-20">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:30px_30px] md:bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
        </div>

        {/* Floating Elements - Responsive Sizing */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-20 h-20 md:w-32 md:h-32 bg-gradient-to-r from-red-500/10 to-red-600/10 rounded-full blur-lg md:blur-xl"
          animate={{
            ...floatingAnimation,
            x: [0, 15, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 right-1/4 w-24 h-24 md:w-40 md:h-40 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-full blur-lg md:blur-xl"
          animate={{
            ...floatingAnimation,
            x: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Connection Lines - Hide on small mobile */}
        <div className="absolute inset-0 opacity-20 md:opacity-30 hidden sm:block">
          <svg width="100%" height="100%" className="absolute inset-0">
            <motion.path
              d="M50,100 C200,50 400,150 650,100"
              stroke="url(#zhongxinGradient)"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M80,250 C250,200 450,300 700,250"
              stroke="url(#zhongxinGradient)"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="zhongxinGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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

      {/* Content */}
      <div className="max-w-7xl mx-auto w-full relative z-10">
        <motion.div
          className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Left Content */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left order-2 lg:order-1">
            <motion.div
              className="space-y-4 md:space-y-6"
              variants={itemVariants}
            >
              {/* Company Badge */}
              <motion.div
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-white px-4 py-2 rounded-full border border-white/20 mb-4"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                <Award size={18} className="text-red-300" />
                <span className="font-semibold text-sm">Leading Woven Fabric Supplier</span>
              </motion.div>

              {/* Main Heading */}
              <motion.h1 
                className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-bold text-white leading-tight md:leading-tight text-balance"
                variants={itemVariants}
              >
                Welcome to
                <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
                  Zhongxin International
                </span>
                Company Limited
              </motion.h1>

              {/* Description */}
              <motion.p 
                className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl mx-auto lg:mx-0 text-pretty"
                variants={itemVariants}
              >
                Premier woven fabric supplier with 30+ years of excellence, connecting Chinese manufacturing with global fashion markets.
              </motion.p>

              {/* Hotline */}
              <motion.div
                className="flex items-center justify-center lg:justify-start gap-3 text-white"
                variants={itemVariants}
              >
                <div className="w-2 h-2 md:w-3 md:h-3 bg-green-400 rounded-full animate-pulse flex-shrink-0"></div>
                <span className="font-semibold text-base md:text-lg">Hotline: 01712-225603</span>
              </motion.div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start"
              variants={itemVariants}
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex-1 sm:flex-none">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-2xl gap-2 md:gap-3 group relative overflow-hidden border-0 text-base md:text-lg py-6 md:py-7">
                  <span className="relative z-10 flex items-center justify-center">
                    Explore Our Fabrics 
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowRight size={18} className="ml-1 md:ml-2" />
                    </motion.div>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.3 }}
                  />
                </Button>
              </motion.div>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="flex-1 sm:flex-none">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/30 hover:bg-white/10 text-white bg-transparent backdrop-blur-sm gap-2 group py-6 md:py-7 text-base md:text-lg">
                  <Play size={16} className="group-hover:scale-110 transition-transform flex-shrink-0" />
                  Our Story
                </Button>
              </motion.div>
            </motion.div>

            {/* Company Stats */}
            <motion.div 
              className="grid grid-cols-3 gap-4 md:gap-6 lg:gap-8 pt-6 md:pt-8 border-t border-white/20"
              variants={itemVariants}
            >
              {[
                { number: '30+', label: 'Years Experience', icon: Award },
                { number: '$50M', label: 'Annual Turnover', icon: TrendingUp },
                { number: '60+', label: 'Team Members', icon: Users }
              ].map((stat, index) => (
                <motion.div 
                  key={index} 
                  className="text-center group"
                  whileHover={{ scale: 1.03 }}
                >
                  <stat.icon className="w-5 h-5 md:w-6 md:h-6 text-red-300 mx-auto mb-1 md:mb-2" />
                  <div className="text-xl md:text-2xl font-bold text-white group-hover:text-red-300 transition-colors">
                    {stat.number}
                  </div>
                  <div className="text-xs md:text-sm text-blue-200 mt-1 leading-tight">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Content - Hero Image */}
          <motion.div
            className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] order-1 lg:order-2 mb-8 lg:mb-0"
            variants={itemVariants}
          >
            {/* Main Hero Image Container */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-blue-500/10 to-purple-500/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl md:shadow-2xl border border-white/20 backdrop-blur-lg"
              whileHover={{ scale: 1.01 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Hero Image */}
              <img
                src="/hero.png"
                alt="Zhongxin International - Premium Woven Fabrics"
                className="w-full h-full object-cover"
              />
              
              {/* Image Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
              
              {/* Company Info Overlay */}
              <div className="absolute bottom-4 left-4 right-4 md:bottom-8 md:left-8 md:right-8 bg-black/40 backdrop-blur-md rounded-lg md:rounded-xl p-4 md:p-6 border border-white/20">
                <h3 className="text-white font-bold text-base md:text-lg mb-1 md:mb-2">Global Textile Excellence</h3>
                <p className="text-white/80 text-xs md:text-sm">
                  China Manufacturing • Bangladesh Operations • Global Distribution
                </p>
              </div>
            </motion.div>

            {/* Floating Certifications */}
            <motion.div
              className="absolute -top-2 -left-2 md:-top-4 md:-left-4 bg-white/10 backdrop-blur-md rounded-xl md:rounded-2xl p-2 md:p-4 shadow-lg border border-white/20"
              animate={floatingAnimation}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-lg md:rounded-xl flex items-center justify-center border border-red-300/30">
                <span className="text-red-300 font-bold text-xs">ISO</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 bg-white/10 backdrop-blur-md rounded-xl md:rounded-2xl p-2 md:p-4 shadow-lg border border-white/20"
              animate={{
                ...floatingAnimation,
                transition: { ...floatingAnimation.transition, delay: 2 }
              }}
            >
              <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-lg md:rounded-xl flex items-center justify-center border border-blue-300/30">
                <span className="text-blue-300 font-bold text-xs">30+</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 md:w-6 md:h-10 border border-white/30 rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 md:h-3 bg-white/50 rounded-full mt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  )
}

export default Hero