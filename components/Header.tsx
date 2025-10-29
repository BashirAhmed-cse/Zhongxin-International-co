"use client"

import { useState, useEffect } from "react"
import { Menu, X, ChevronDown, Factory, Phone, Globe, Users, Building, Award, Shirt, Heart, MapPin, Image, Microscope, TrendingUp, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    // Close mobile menu first
    setIsOpen(false)
    setActiveDropdown(null)
    
    // Small delay to ensure menu is closed before scrolling
    setTimeout(() => {
      const element = document.getElementById(sectionId)
      if (element) {
        // Get the element's position relative to viewport
        const elementRect = element.getBoundingClientRect()
        const absoluteElementTop = elementRect.top + window.pageYOffset
        const middleOfViewport = window.innerHeight / 2
        
        // Calculate scroll position (center the element in viewport)
        const scrollTo = absoluteElementTop - middleOfViewport + (elementRect.height / 2)
        
        // Use smooth scroll
        window.scrollTo({
          top: scrollTo,
          behavior: 'smooth'
        })
      }
    }, 100)
  }

  const navItems = [
    { 
      name: "Company", 
      icon: Building,
      dropdown: [
        { name: "Management", href: "management", icon: Users },
        { name: "Company Overview", href: "company-overview", icon: Building },
        { name: "Strategic Partnership", href: "strategic-partnership", icon: TrendingUp },
        { name: "Fabrication", href: "strategic-partnership2", icon: Shirt },
      ]
    },
    { 
      name: "Products", 
      icon: Shirt,
      dropdown: [
        { name: "Products & Services", href: "our-products-and-services", icon: Palette },
        { name: "Sustainable Products", href: "our-sustainable-product", icon: Heart },
        { name: "Fabric Gallery", href: "fabric-picture-gallery", icon: Image },
        { name: "Microfiber Collections", href: "micro-fiber-collections", icon: Microscope },
      ]
    },
    { 
      name: "Quality", 
      icon: Award,
      dropdown: [
        { name: "Promotional Tools", href: "promotional-tools", icon: TrendingUp },
        { name: "QC Activities", href: "qc-activities", icon: Microscope },
        { name: "Certificates", href: "certificates", icon: Award },
      ]
    },
    { 
      name: "About", 
      icon: Heart,
      dropdown: [
        { name: "CSR Initiatives", href: "csr-section", icon: Heart },
        { name: "Customer Support", href: "customer-support", icon: Users },
        { name: "Location Map", href: "location-map", icon: MapPin },
      ]
    }
  ]

  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  }

  const navItemVariants = {
    hidden: { y: -20, opacity: 0 },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1 + 0.3,
        duration: 0.6,
        ease: "easeOut"
      }
    })
  }

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.4,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeInOut"
      }
    }
  }

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }

  return (
    <motion.header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-slate-900/95 backdrop-blur-xl shadow-2xl border-b border-white/10" 
          : "bg-transparent"
      }`}
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Top Bar */}
      <div className="border-b border-white/10 bg-gradient-to-r from-red-900/20 to-blue-900/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-2 text-sm">
            <motion.div 
              className="flex items-center gap-4 text-blue-100"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2">
                <Factory size={14} className="text-red-300" />
                <span>Since 1992 • Woven Fabric Specialist</span>
              </div>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex items-center gap-2 text-green-300">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-semibold">Hotline: 01712-225603</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            className="flex items-center gap-3 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            onClick={() => scrollToSection("hero")}
          >
            <motion.div 
              className="relative"
              animate={floatingAnimation}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-red-600 to-blue-600 rounded-xl flex items-center justify-center shadow-2xl group-hover:shadow-red-500/25 transition-all duration-300">
                <span className="text-white font-bold text-lg">ZX</span>
              </div>
              <motion.div 
                className="absolute -inset-1 bg-gradient-to-r from-red-500 to-blue-500 rounded-xl blur opacity-30 -z-10"
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <h1 className="text-xl font-bold bg-gradient-to-r from-red-200 via-white to-blue-200 bg-clip-text text-transparent">
                Zhongxin
              </h1>
              <p className="text-xs text-blue-200 opacity-80">International Company</p>
            </motion.div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item, index) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.name}
                  className="relative"
                  variants={navItemVariants}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  onMouseEnter={() => setActiveDropdown(item.name)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <motion.button
                    className="flex items-center gap-2 text-sm font-semibold text-blue-100 hover:text-white transition-all duration-300 group relative px-4 py-2 rounded-xl hover:bg-white/5"
                    whileHover={{ y: -2 }}
                  >
                    <Icon size={16} className="text-red-300" />
                    {item.name}
                    <motion.div
                      animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown size={16} className="text-red-300" />
                    </motion.div>
                    <motion.div 
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-400 to-blue-400 group-hover:w-full transition-all duration-300"
                      initial={false}
                      animate={{ width: activeDropdown === item.name ? "100%" : "0%" }}
                    />
                  </motion.button>

                  {/* Dropdown Menu */}
                  <AnimatePresence>
                    {activeDropdown === item.name && (
                      <motion.div
                        className="absolute top-full left-0 mt-2 w-64 bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden"
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                      >
                        <div className="p-2">
                          {item.dropdown.map((dropdownItem, idx) => {
                            const DropdownIcon = dropdownItem.icon
                            return (
                              <motion.button
                                key={dropdownItem.name}
                                onClick={() => scrollToSection(dropdownItem.href)}
                                className="flex items-center gap-3 w-full text-left px-4 py-3 text-sm text-blue-100 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200 group"
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                              >
                                <DropdownIcon size={16} className="text-red-300 group-hover:scale-110 transition-transform" />
                                <span>{dropdownItem.name}</span>
                              </motion.button>
                            )
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>

          {/* Desktop CTA */}
          <motion.div
            className="hidden lg:flex items-center gap-4"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-2xl border-0 gap-2 group relative overflow-hidden"
                onClick={() => scrollToSection("customer-support")}
              >
                <motion.span 
                  className="relative z-10 flex items-center"
                  whileHover={{ x: 2 }}
                >
                  Contact Us
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.div>
                </motion.span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-red-700 to-red-800"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </Button>
            </motion.div>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button 
            className="lg:hidden p-3 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20"
            onClick={() => setIsOpen(!isOpen)}
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X size={20} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu size={20} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="absolute top-full left-4 right-4 mt-2 bg-slate-900/95 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl lg:hidden overflow-hidden"
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <div className="p-4 space-y-1">
                {navItems.map((item, index) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="border-b border-white/10 last:border-b-0">
                        <button
                          onClick={() => {
                            if (item.dropdown) {
                              setActiveDropdown(activeDropdown === item.name ? null : item.name)
                            } else {
                              // If no dropdown, scroll directly
                              scrollToSection(item.name.toLowerCase().replace(' ', '-'))
                            }
                          }}
                          className="flex items-center justify-between w-full text-left py-4 text-base font-semibold text-white hover:text-red-300 transition-colors duration-200"
                        >
                          <div className="flex items-center gap-3">
                            <Icon size={18} className="text-red-300" />
                            {item.name}
                          </div>
                          {item.dropdown && (
                            <motion.div
                              animate={{ rotate: activeDropdown === item.name ? 180 : 0 }}
                              transition={{ duration: 0.2 }}
                            >
                              <ChevronDown size={18} className="text-red-300" />
                            </motion.div>
                          )}
                        </button>
                        
                        {/* Mobile Dropdown */}
                        <AnimatePresence>
                          {item.dropdown && activeDropdown === item.name && (
                            <motion.div
                              className="ml-6 overflow-hidden"
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.3 }}
                            >
                              <div className="py-2 space-y-1">
                                {item.dropdown.map((dropdownItem, dropdownIndex) => {
                                  const DropdownIcon = dropdownItem.icon
                                  return (
                                    <motion.button
                                      key={dropdownItem.name}
                                      onClick={() => scrollToSection(dropdownItem.href)}
                                      className="flex items-center gap-3 w-full text-left py-3 px-4 text-blue-100 hover:text-white hover:bg-white/5 rounded-xl transition-all duration-200 text-sm"
                                      initial={{ opacity: 0, x: -10 }}
                                      animate={{ opacity: 1, x: 0 }}
                                      transition={{ delay: dropdownIndex * 0.1 }}
                                    >
                                      <DropdownIcon size={16} className="text-red-300" />
                                      {dropdownItem.name}
                                    </motion.button>
                                  )
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </motion.div>
                  )
                })}
                
                {/* Mobile CTA */}
                <motion.div
                  className="pt-4 border-t border-white/10"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button 
                    className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-2xl py-4 text-base"
                    onClick={() => scrollToSection("customer-support")}
                  >
                    Contact Us
                  </Button>
                  
                  {/* Hotline */}
                  <div className="flex items-center justify-center gap-3 mt-3 text-green-300 text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="font-semibold">01712-225603</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}