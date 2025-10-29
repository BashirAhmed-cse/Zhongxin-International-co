"use client"
import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Building, User, Globe, Award } from 'lucide-react'

const ManagementSection = () => {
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
      y: -5,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  }

  const managementData = {
    chinaOffice: {
      title: "China Office",
      location: "Shanghai, China",
      team: [
        {
          name: "Wang Yan",
          position: "Chairman",
          phone: "+0086-21-50899795",
          email: "zhongxinshanghai@vip.163.com",
          icon: User
        },
        {
          name: "Moniruddin Md Helaly",
          position: "Managing Director",
          phone: "+8613761726820",
          email: "zhongxinshanghai@vip.163.com",
          icon: Building
        }
      ]
    },
    bangladeshOffice: {
      title: "Bangladesh Office",
      location: "Dhaka, Bangladesh",
      team: [
        {
          name: "Md. Razu Talukder",
          position: "Director, Marketing",
          phone: "+8801712225603",
          email: "razu@zhongxinintl.com",
          icon: Globe
        }
      ]
    }
  }

  return (
    <section className="relative py-20 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
      {/* Background Elements - Matching Hero Section */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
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
              stroke="url(#managementGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,300 C350,250 550,350 750,300"
              stroke="url(#managementGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="managementGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/20 mb-6"
            variants={itemVariants}
          >
            <Award className="w-5 h-5 text-red-300" />
            <span className="font-semibold">Leadership Team</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            variants={itemVariants}
          >
            MANAGEMENT &
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              OWNERSHIP
            </span>
          </motion.h2>

          <motion.p
            className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Meet the dedicated leadership team driving Zhongxin International's global success in woven fabric manufacturing and distribution.
          </motion.p>
        </motion.div>

        {/* Offices Grid */}
        <motion.div
          className="grid lg:grid-cols-2 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {/* China Office */}
          <motion.div
            className="group"
            variants={itemVariants}
          whileHover="hover"
          transition={{ duration: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 hover:border-white/30 transition-all duration-300 h-full shadow-2xl">
              {/* Office Header */}
              <div className="flex items-center gap-4 mb-8">
                <motion.div 
                  className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl flex items-center justify-center border border-red-300/30"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Building className="w-6 h-6 text-red-300" />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{managementData.chinaOffice.title}</h3>
                  <div className="flex items-center gap-2 text-blue-200 mt-1">
                    <MapPin className="w-4 h-4 text-red-300" />
                    <span className="text-sm">{managementData.chinaOffice.location}</span>
                  </div>
                </div>
              </div>

              {/* Team Members */}
              <div className="space-y-6">
                {managementData.chinaOffice.team.map((member, index) => (
                  <motion.div
                    key={index}
                    className="bg-black/30 rounded-2xl p-6 border border-white/10 hover:border-red-300/30 transition-all duration-300 group/card"
                    variants={cardVariants}
                    whileHover="hover"
                  >
                    <div className="flex items-start gap-4">
                      <motion.div 
                        className="w-14 h-14 bg-gradient-to-br from-red-500/20 to-red-600/20 rounded-xl flex items-center justify-center border border-red-300/30 flex-shrink-0 group-hover/card:border-red-300/50 transition-colors"
                        whileHover={{ scale: 1.1 }}
                      >
                        <member.icon className="w-6 h-6 text-red-300" />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xl font-bold text-white mb-1 group-hover/card:text-red-300 transition-colors">
                          {member.name}
                        </h4>
                        <p className="text-red-300 font-semibold mb-4">{member.position}</p>
                        
                        {/* Contact Info */}
                        <div className="space-y-3">
                          <motion.div 
                            className="flex items-center gap-3 text-blue-100 group-hover/card:text-white transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                            <a 
                              href={`tel:${member.phone.replace(/\s+/g, '')}`}
                              className="hover:text-green-300 transition-colors break-all"
                            >
                              {member.phone}
                            </a>
                          </motion.div>
                          <motion.div 
                            className="flex items-center gap-3 text-blue-100 group-hover/card:text-white transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            <Mail className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                            <a 
                              href={`mailto:${member.email}`}
                              className="hover:text-yellow-300 transition-colors break-all"
                            >
                              {member.email}
                            </a>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Bangladesh Office */}
          <motion.div
            className="group"
            variants={itemVariants}
            whileHover="hover"
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 hover:border-white/30 transition-all duration-300 h-full shadow-2xl">
              {/* Office Header */}
              <div className="flex items-center gap-4 mb-8">
                <motion.div 
                  className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center border border-blue-300/30"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400, damping: 10 }}
                >
                  <Globe className="w-6 h-6 text-blue-300" />
                </motion.div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{managementData.bangladeshOffice.title}</h3>
                  <div className="flex items-center gap-2 text-blue-200 mt-1">
                    <MapPin className="w-4 h-4 text-blue-300" />
                    <span className="text-sm">{managementData.bangladeshOffice.location}</span>
                  </div>
                </div>
              </div>

              {/* Team Members */}
              <div className="space-y-6">
                {managementData.bangladeshOffice.team.map((member, index) => (
                  <motion.div
                    key={index}
                    className="bg-black/30 rounded-2xl p-6 border border-white/10 hover:border-blue-300/30 transition-all duration-300 group/card"
                    variants={cardVariants}
                    whileHover="hover"
                  >
                    <div className="flex items-start gap-4">
                      <motion.div 
                        className="w-14 h-14 bg-gradient-to-br from-blue-500/20 to-blue-600/20 rounded-xl flex items-center justify-center border border-blue-300/30 flex-shrink-0 group-hover/card:border-blue-300/50 transition-colors"
                        whileHover={{ scale: 1.1 }}
                      >
                        <member.icon className="w-6 h-6 text-blue-300" />
                      </motion.div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xl font-bold text-white mb-1 group-hover/card:text-blue-300 transition-colors">
                          {member.name}
                        </h4>
                        <p className="text-blue-300 font-semibold mb-4">{member.position}</p>
                        
                        {/* Contact Info */}
                        <div className="space-y-3">
                          <motion.div 
                            className="flex items-center gap-3 text-blue-100 group-hover/card:text-white transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            <Phone className="w-4 h-4 text-green-400 flex-shrink-0" />
                            <a 
                              href={`tel:${member.phone.replace(/\s+/g, '')}`}
                              className="hover:text-green-300 transition-colors break-all"
                            >
                              {member.phone}
                            </a>
                          </motion.div>
                          <motion.div 
                            className="flex items-center gap-3 text-blue-100 group-hover/card:text-white transition-colors"
                            whileHover={{ x: 5 }}
                          >
                            <Mail className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                            <a 
                              href={`mailto:${member.email}`}
                              className="hover:text-yellow-300 transition-colors break-all"
                            >
                              {member.email}
                            </a>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Global Presence Footer */}
        <motion.div
          className="text-center mt-16 pt-8 border-t border-white/20"
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <p className="text-blue-200 text-lg">
            Connecting Chinese manufacturing excellence with global markets since 1992
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default ManagementSection