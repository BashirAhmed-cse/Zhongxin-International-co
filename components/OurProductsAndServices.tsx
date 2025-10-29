"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Shirt, Palette, Layers, Sparkles, Printer, Package, ArrowRight, Factory, Target } from "lucide-react"

const OurProductsAndServices = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: "spring", stiffness: 100, damping: 20, duration: 0.8 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 }
    },
    hover: {
      y: -12,
      scale: 1.03,
      transition: { type: "spring", stiffness: 400, damping: 25 }
    }
  }

  const products = [
    {
      image: "/products/product.png",
      title: "100% COTTON YARN DYED",
      subtitle: "POPLIN, CANVAS, OXFORD, MELANGE/COLOR MELANGE",
      details: "CHAMBRAY, JACQUARD, SEERSUCKER, SLUBYARN, STRIPES, CHECKS",
      icon: Shirt,
      color: "from-red-400 to-red-600",
      stats: "40+ Variants"
    },
    {
      image: "/products/product2.png",
      title: "POLYESTER",
      subtitle: "CHIFFON, GEORGETTE (BOTH SOLID & PRINT), MICRO FIBER",
      details: "TWILL, PRINT, SILK, STRETCH CORDUROY",
      icon: Sparkles,
      color: "from-blue-400 to-blue-600",
      stats: "25+ Finishes"
    },
    {
      image: "/products/product3.png",
      title: "BLENDED FABRICS",
      subtitle: "COTTON/VISCOSE, LINEN/VISCOSE, LINEN/COTTON",
      details: "SUPPLY ON YARN DYED ALL OVER PRINT, SOLID",
      icon: Layers,
      color: "from-purple-400 to-purple-600",
      stats: "Premium Quality"
    },
    {
      image: "/products/product4.png",
      title: "FLANNEL RANGE",
      subtitle: "YARN DYED & PRINTED",
      details: "100% COTTON, CVC, TC",
      icon: Package,
      color: "from-orange-400 to-orange-600",
      stats: "All Seasons"
    },
    {
      image: "/products/product5.png",
      title: "TAFFETA",
      subtitle: "FEATURE & LOOKING ARE SAME",
      details: "CAN MAKE BOTH SOLID & AOP COLOR (REACTIVE AND DIGITAL PRINT)",
      icon: Printer,
      color: "from-green-400 to-green-600",
      stats: "Custom Prints"
    },
    {
      image: "/products/product6.png",
      title: "LINEN MIXES",
      subtitle: "LINEN/COTTON/VISCOSE",
      details: "ALL OVER PRINT AND YARN DYED",
      icon: Palette,
      color: "from-amber-400 to-amber-600",
      stats: "Luxury Textures"
    },
    {
      image: "/products/product7.png",
      title: "TC",
      subtitle: "Versatile Yarn-Dyed & Piece-Dyed Woven Fabrics for Tailored Apparel",
      details: "SOLID - TWILL PLAIN WEAVE,YARN DYED , Y/D DOBBY , Y/D,FIL-A-FIL , CROSS DYED , TOP DYED",
      icon: Palette,
      color: "from-amber-400 to-amber-600",
      stats: "Luxury Textures"
    },
    {
      image: "/products/product8.png",
      title: "ACRYLIC",
      subtitle: "ABLE TO MAKE ON FLANNEL FABRIC",
      details: "ABLE TO MAKE ON FLANNEL FABRIC",
      icon: Palette,
      color: "from-amber-400 to-amber-600",
      stats: "Luxury Textures"
    },
    {
      image: "/products/product9.png",
      title: "CVC",
      subtitle: "SOLID - TWILL PLAIN WEAVE,YARN DYED",
      details: "SOLID - TWILL PLAIN WEAVE,YARN DYED , Y/D DOBBY , Y/D,FIL-A-FIL , CROSS DYED , TOP DYED",
      icon: Palette,
      color: "from-amber-400 to-amber-600",
      stats: "Luxury Textures"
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
              stroke="url(#productsGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,300 C350,250 550,350 750,300"
              stroke="url(#productsGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="productsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
          className="text-center mb-20"
          initial={{ opacity: 0, y: 80 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/20 mb-8"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Factory size={20} className="text-red-300" />
            <span className="font-semibold">Premium Fabric Solutions</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            OUR
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              PRODUCTS & SERVICES
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Comprehensive woven fabric portfolio with 30+ years of manufacturing excellence, 
            delivering premium quality across all fabric categories
          </motion.p>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
        >
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                className="group relative"
              >
                {/* Main Card */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 overflow-hidden h-full flex flex-col transition-all duration-500 group-hover:border-white/30 group-hover:shadow-2xl">
                  {/* Image Section */}
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Icon Badge */}
                    <motion.div 
                      className={`absolute top-4 left-4 w-12 h-12 bg-gradient-to-br ${product.color} rounded-xl flex items-center justify-center shadow-lg border border-white/20`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>

                    {/* Stats Badge */}
                    <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md rounded-full px-3 py-1 border border-white/20">
                      <span className="text-xs font-semibold text-white">{product.stats}</span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-red-300 transition-colors duration-300 line-clamp-2">
                      {product.title}
                    </h3>
                    
                    <p className="text-blue-100 font-medium mb-3 text-sm leading-relaxed">
                      {product.subtitle}
                    </p>
                    
                    {product.details && (
                      <p className="text-blue-200 text-xs mb-4 leading-relaxed">
                        {product.details}
                      </p>
                    )}

                    {/* CTA Button */}
                    <motion.div 
                      className="mt-auto pt-4 border-t border-white/10"
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-center gap-2 text-red-300 group-hover:text-red-200 transition-colors">
                        <span className="text-sm font-semibold">Explore Collection</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  </div>

                  {/* Hover Gradient Overlay */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    initial={false}
                  />
                </div>

                {/* Floating Elements on Hover */}
                <motion.div
                  className="absolute -top-2 -right-2 w-4 h-4 bg-red-400 rounded-full opacity-0 group-hover:opacity-100 shadow-lg shadow-red-500/50"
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
            )
          })}
        </motion.div>

        {/* Services Highlight */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 md:p-12 mb-16"
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          whileHover={{ scale: 1.01 }}
        >
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/30 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <Target size={20} className="text-red-300" />
              <span className="font-bold">Custom Manufacturing Services</span>
            </motion.div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              BESPOKE FABRIC SOLUTIONS FOR YOUR BRAND
            </h3>
            <p className="text-lg text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              From custom dyeing and printing to specialized weaves and finishes. 
              We engineer fabrics that perfectly match your brand's vision and quality standards.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {['Custom Dyeing', 'Digital Printing', 'Special Weaves', 'Quality Testing'].map((service, index) => (
                <motion.div
                  key={index}
                  className="bg-black/30 rounded-xl p-3 text-center border border-white/10"
                  whileHover={{ scale: 1.05, y: -2 }}
                >
                  <span className="text-sm font-semibold text-white">{service}</span>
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
              Ready to Transform Your Fabric Vision?
            </h3>
            <p className="text-blue-100 max-w-2xl mb-6">
              Connect with our fabric experts to discuss your specific requirements and get custom samples
            </p>
            <motion.button
              className="group relative bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-red-500/25 transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Request Consultation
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

export default OurProductsAndServices