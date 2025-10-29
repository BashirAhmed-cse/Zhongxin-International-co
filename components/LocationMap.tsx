"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { MapPin, Building2, Navigation, Phone, Mail, ExternalLink } from "lucide-react"

const LocationMap = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.4 }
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

  const googleMapsUrl = "https://www.google.com/maps/place/Zhongxin/@23.8744769,90.3897417,17z/data=!3m1!4b1!4m6!3m5!1s0x3755c5d6a888f1bd:0x1d41029ac75d86a7!8m2!3d23.8744769!4d90.3897417!16s%2Fg%2F11tww00qxy?entry=ttu&g_ep=EgoyMDI1MTAyNi4wIKXMDSoASAFQAw%3D%3D"

  const handleGetDirections = () => {
    window.open(googleMapsUrl, '_blank', 'noopener,noreferrer')
  }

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
              stroke="url(#mapGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
            />
            <motion.path
              d="M150,400 C350,350 550,450 750,400"
              stroke="url(#mapGradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
            />
            <defs>
              <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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
            <MapPin size={20} className="text-red-300" />
            <span className="font-semibold">Visit Our Office</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              LOCATION MAP
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Find us easily at our Uttara office in Dhaka. We're conveniently located with 
            excellent accessibility and nearby amenities.
          </motion.p>
        </motion.div>

        {/* Map + Building Layout */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-8 items-start"
        >
          {/* Interactive Map */}
          <motion.div
            variants={itemVariants}
            className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20 shadow-xl hover:border-white/40 transition-all duration-300"
            whileHover={{ scale: 1.01, y: -5 }}
          >
            <div className="relative h-170">
              {/* Google Maps Iframe */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.202838665095!2d90.3897417!3d23.8744769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c5d6a888f1bd%3A0x1d41029ac75d86a7!2sZhongxin!5e0!3m2!1sen!2sbd!4v1698765432107!5m2!1sen!2sbd"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '24px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="rounded-3xl"
              />

              {/* Map Overlay Badge */}
              <motion.div
                className="absolute top-6 left-6 bg-white/90 backdrop-blur-md rounded-2xl p-4 shadow-xl flex items-center gap-3"
                initial={{ x: -100, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
              >
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="font-bold text-gray-800">Zhongxin International</p>
                  <p className="text-xs text-gray-600">Company Ltd.</p>
                </div>
              </motion.div>

              {/* Landmark Pins */}
              <motion.div
                className="absolute bottom-8 right-8 space-y-3"
                initial={{ x: 100, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ delay: 0.8 }}
              >
                {[
                  { name: "SBDL Padma Nagar", icon: Navigation },
                  { name: "Taste of Orient", icon: MapPin },
                  { name: "Vintage", icon: MapPin }
                ].map((landmark, i) => {
                  const Icon = landmark.icon
                  return (
                    <motion.div
                      key={i}
                      className="flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-3 py-2 text-xs font-medium text-gray-700 shadow-lg"
                      whileHover={{ scale: 1.05 }}
                    >
                      <Icon className="w-4 h-4 text-red-500" />
                      <span>{landmark.name}</span>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          </motion.div>

          {/* Building Photo + Details */}
          <motion.div
            variants={itemVariants}
            className="space-y-8"
          >
            {/* Building Image */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl overflow-hidden border border-white/20 shadow-xl hover:border-white/40 transition-all duration-300">
              <div className="relative h-64 lg:h-80">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <div className="bg-gradient-to-br from-red-600/30 to-blue-600/30 h-full flex items-center justify-center">
                  <div className="text-center text-white relative z-20">
                    <Building2 className="w-20 h-20 mx-auto mb-4" />
                    <p className="text-2xl font-bold">SBDL Padma Nagar</p>
                    <p className="text-sm opacity-80">Uttara, Dhaka</p>
                  </div>
                </div>
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-red-500/20 to-blue-500/20 blur-3xl" />
              </div>
            </div>

            {/* Location Details Card */}
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-xl hover:border-white/40 transition-all duration-300">
              <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <MapPin className="w-7 h-7 text-red-300" />
                Office Location
              </h3>

              <div className="space-y-4 text-blue-100">
                <div>
                  <p className="font-medium text-white">Zhongxin International Company Ltd.</p>
                  <p className="text-sm mt-1 leading-relaxed">
                    38 Sonargoan Janapath (SBDL Padma Nagar)<br />
                    Sector-11, Uttara, Dhaka-1230, Bangladesh
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-3 group/item">
                    <Phone className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                    <div>
                      <p className="text-xs text-blue-200">Tel</p>
                      <p className="font-medium text-sm">88-02-48957263</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 group/item">
                    <Mail className="w-5 h-5 text-red-300 group-hover/item:scale-110 transition-transform" />
                    <div>
                      <p className="text-xs text-blue-200">Email</p>
                      <p className="font-medium text-sm">info@zhongxinintl.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Directions Button */}
              <motion.button
                onClick={handleGetDirections}
                className="mt-6 w-full bg-gradient-to-r from-red-600 to-blue-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg hover:shadow-red-500/30 transition-all group relative overflow-hidden"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Animated Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <span className="relative z-10 flex items-center gap-2">
                  <Navigation className="w-5 h-5" />
                  Get Directions
                  <ExternalLink className="w-4 h-4" />
                </span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>

        {/* Nearby Landmarks */}
        <motion.div
          className="mt-16 grid md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {[
            { name: "Domino's Pizza", distance: "2 min walk", color: "from-red-500 to-orange-500" },
            { name: "Hotel Highgarden", distance: "3 min walk", color: "from-blue-500 to-cyan-500" },
            { name: "Lake Park", distance: "5 min walk", color: "from-green-500 to-emerald-500" },
            { name: "Uttara Sector 13", distance: "Main Hub", color: "from-purple-500 to-indigo-500" }
          ].map((place, i) => (
            <motion.div
              key={i}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 text-center hover:border-white/40 transition-all duration-300 group"
              whileHover={{ scale: 1.05, y: -5 }}
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${place.color} rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <p className="font-medium text-white text-sm group-hover:text-red-300 transition-colors">{place.name}</p>
              <p className="text-xs text-blue-200 mt-1">{place.distance}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <motion.button
            onClick={handleGetDirections}
            className="group relative bg-gradient-to-r from-red-600 to-blue-600 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-red-500/40 transition-all duration-300 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {/* Animated Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <span className="relative z-10 flex items-center gap-3">
              Visit Us Today
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Building2 className="w-5 h-5" />
              </motion.div>
            </span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}

export default LocationMap