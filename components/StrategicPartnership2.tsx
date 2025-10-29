"use client"
import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { Shirt, Ruler, Palette, Layers, CheckSquare, Factory, Building2, ArrowRight, Search, Filter, Download } from "lucide-react"
import { useState } from "react"

const StrategicPartnership2 = () => {
  const fabrications = [
    { name: "100% Cotton Yarn Dyed Fil-A-Fil", construction: "120X70/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Yarn Dyed Check", construction: "130X90/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Yarn Dyed Jacquard", construction: "120X70/40X40+40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Yarn Dyed Stripe", construction: "120X80/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Yarn Dyed Chambray", construction: "130X70/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Yarn Dyed Oxford", construction: "100X50/40/2X32", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Solid Dyed Oxford", construction: "100X50/40/2X32", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Yarn Dyed Seersucker", construction: "120X70/40/2+40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Solid Dyed", construction: "110X70/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Double Layer Solid & Yarn Dyed", construction: "108X96/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Double Layer Solid & Yarn Dyed", construction: "133X72/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Print", construction: "133X72/40X40", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Canvas Solid Dyed", construction: "100X50/20X20", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Canvas AOP", construction: "100X50/20X20", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Flannel Yarn Dyed", construction: "64X54/21X21", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Flannel Yarn Dyed", construction: "68X54/16X16", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Corduroy Solid Yarn Dyed (8 Walls)", construction: "128X64/12X16", width: '57/58"', type: "Cotton" },
    { name: "100% Cotton Corduroy Solid Yarn Dyed (16 Walls)", construction: "68X54/16X16", width: '57/58"', type: "Cotton" },
    { name: "100% Rayon Yarn Dyed", construction: "90X70/32X32", width: '53/54"', type: "Rayon" },
    { name: "100% Viscose Yarn Dyed", construction: "80X60/21X21", width: '53/54"', type: "Viscose" },
    { name: "100% Rayon Solid Dyed or Print", construction: "68X68/30X30", width: '53/54"', type: "Rayon" },
    { name: "100% Viscose Solid Dyed or Print", construction: "100X80/45X45", width: '53/54"', type: "Viscose" },
    { name: "100% Viscose Twill Yarn Dyed", construction: "106X66/30X30", width: '53/54"', type: "Viscose" },
    { name: "100% Polyester Chiffon Print", construction: "168X94/75DX75D", width: '57/58"', type: "Polyester" },
    { name: "55% Polyester 45% Rayon Yarn Dyed", construction: "120X60/30X45", width: '57/58"', type: "Blend" },
    { name: "51% Rayon 49% Cotton Yarn Dyed", construction: "90X80/32X40", width: '57/58"', type: "Blend" },
    { name: "(CVC) 50% Cotton 45% Polyester Yarn Dyed", construction: "120X70/45X45", width: '57/58"', type: "CVC" },
    { name: "(CVC) 60% Cotton 40% Polyester Yarn Dyed Seersucker", construction: "120X80/45/2+45X45", width: '57/58"', type: "CVC" },
    { name: "(CVC) 60% Cotton 40% Polyester Yarn Dyed", construction: "110X80/45X45", width: '57/58"', type: "CVC" },
    { name: "(CVC) 60% Cotton 40% Polyester Yarn Dyed Fil-A-Fil", construction: "110X70/45X45", width: '57/58"', type: "CVC" },
    { name: "(CVC) 55% Cotton 45% Polyester Yarn Dyed", construction: "130X70/45X45", width: '57/58"', type: "CVC" },
    { name: "(CVC) 55% Cotton 45% Polyester Solid Dyed", construction: "110X76/45X45", width: '57/58"', type: "CVC" },
    { name: "(CVC) 55% Cotton 45% Polyester Print", construction: "110X76/45X45", width: '57/58"', type: "CVC" },
    { name: "97% Cotton 3% Spandex Solid or Print", construction: "133X72/40X40+70D", width: '57/58"', type: "Stretch" },
    { name: "65% Cotton 32% Nylon 3% Spandex Solid or Print", construction: "133X72/40X40+70D", width: '57/58"', type: "Stretch" },
    { name: "100% Taslon Solid Dyed or Print", construction: "GSM 105-130", width: '57/58"', type: "Technical" },
    { name: "100% Nylon Solid or Print", construction: "GSM 105-130", width: '57/58"', type: "Technical" },
    { name: "100% Microfiber Solid Dyed or Print", construction: "GSM 105-130", width: '57/58"', type: "Technical" },
    { name: "[TC] 65% Polyester 35% Cotton Yarn Dyed", construction: "120X70/45X45", width: '57/58"', type: "TC" },
    { name: "[TC] 70% Polyester 30% Cotton Yarn Dyed", construction: "130X70/45X45", width: '57/58"', type: "TC" },
    { name: "[TC] 60% Polyester 40% Cotton Yarn Dyed", construction: "120X70/45X45", width: '57/58"', type: "TC" },
    { name: "[TC] 65% Polyester 35% Cotton Solid Dyed", construction: "110X76/45X45", width: '57/58"', type: "TC" },
    { name: "[TC] 65% Polyester 35% Cotton Print", construction: "110X76/45X45", width: '57/58"', type: "TC" },
    { name: "[TC] 65% Polyester 35% Cotton Solid Dyed", construction: "133X72/45X45", width: '57/58"', type: "TC" },
    { name: "100% Linen Yarn Dyed", construction: "52X54/21X17", width: '53/54"', type: "Linen" },
    { name: "55% Linen 45% Cotton", construction: "80X60/40X21", width: '57/58"', type: "Linen" },
    { name: "55% Linen 45% Cotton", construction: "60X55/30X21", width: '53/54"', type: "Linen" },
    { name: "80% Cotton 20% Linen Yarn Dyed", construction: "60X55/30X21", width: '53/54"', type: "Linen" },
  ]

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("All")

  const fabricTypes = ["All", ...new Set(fabrications.map(f => f.type))]
  const filteredFabrics = fabrications.filter(fabric => {
    const matchesSearch = fabric.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         fabric.construction.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === "All" || fabric.type === selectedType
    return matchesSearch && matchesType
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03
      }
    }
  }

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  }

  const typeColors = {
    "Cotton": "bg-red-500/20 text-red-300 border-red-300/30",
    "CVC": "bg-orange-500/20 text-orange-300 border-orange-300/30",
    "Rayon": "bg-blue-500/20 text-blue-300 border-blue-300/30",
    "Viscose": "bg-purple-500/20 text-purple-300 border-purple-300/30",
    "Polyester": "bg-indigo-500/20 text-indigo-300 border-indigo-300/30",
    "Blend": "bg-teal-500/20 text-teal-300 border-teal-300/30",
    "Stretch": "bg-green-500/20 text-green-300 border-green-300/30",
    "Technical": "bg-cyan-500/20 text-cyan-300 border-cyan-300/30",
    "TC": "bg-yellow-500/20 text-yellow-300 border-yellow-300/30",
    "Linen": "bg-amber-500/20 text-amber-300 border-amber-300/30"
  }

  return (
    <section className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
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
          >
            <Shirt size={20} className="text-red-300" />
            <span className="font-semibold">Premium Fabric Engineering</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            STRATEGIC
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              FABRICATION
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Comprehensive fabric portfolio with 48+ specialized constructions for global apparel excellence
          </motion.p>
        </motion.div>

        {/* Search and Filter Bar */}
        <motion.div
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1 w-full">
              {/* Search Input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-300 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search fabrics by name or construction..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-white/5 border border-white/20 rounded-xl pl-10 pr-4 py-3 text-white placeholder-blue-200 focus:outline-none focus:border-red-300 transition-colors"
                />
              </div>

              {/* Type Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-blue-300 w-5 h-5" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-white/5 border border-white/20 rounded-xl pl-10 pr-8 py-3 text-white focus:outline-none focus:border-red-300 transition-colors appearance-none cursor-pointer"
                >
                  {fabricTypes.map(type => (
                    <option key={type} value={type} className="bg-slate-800 text-white">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Download Button */}
            <motion.button
              className="flex items-center gap-2 bg-white/10 border border-white/20 text-white px-4 py-3 rounded-xl hover:bg-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Export</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Modern Table */}
        <motion.div
          ref={ref}
          className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden"
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-6 border-b border-white/20 bg-white/5">
            <div className="col-span-5">
              <span className="text-white font-semibold text-sm uppercase tracking-wider">Fabric Name</span>
            </div>
            <div className="col-span-3">
              <span className="text-white font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Construction
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-white font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                Width
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-white font-semibold text-sm uppercase tracking-wider">Type</span>
            </div>
          </div>

          {/* Table Body */}
          <div className="max-h-[600px] overflow-y-auto">
            {filteredFabrics.map((fabric, index) => (
              <motion.div
                key={index}
                className="grid grid-cols-12 gap-4 p-6 border-b border-white/10 hover:bg-white/5 transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{ scale: 1.005, x: 8 }}
              >
                {/* Fabric Name */}
                <div className="col-span-5">
                  <h4 className="text-white font-medium group-hover:text-red-300 transition-colors">
                    {fabric.name}
                  </h4>
                </div>

                {/* Construction */}
                <div className="col-span-3">
                  <div className="flex items-center gap-2 text-blue-200">
                    <code className="bg-white/10 px-2 py-1 rounded text-sm font-mono">
                      {fabric.construction}
                    </code>
                  </div>
                </div>

                {/* Width */}
                <div className="col-span-2">
                  <div className="flex items-center gap-2 text-blue-200">
                    <span className="text-sm font-medium">{fabric.width}</span>
                  </div>
                </div>

                {/* Type Badge */}
                <div className="col-span-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${typeColors[fabric.type as keyof typeof typeColors] || 'bg-gray-500/20 text-gray-300 border-gray-300/30'}`}>
                    {fabric.type}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-white/5 border-t border-white/20">
            <div className="flex items-center justify-between text-sm text-blue-200">
              <span>Showing {filteredFabrics.length} of {fabrications.length} fabrics</span>
              <span className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                Live Inventory
              </span>
            </div>
          </div>
        </motion.div>

        {/* Custom Fabrication Highlight */}
        <motion.div
          className="mt-12 bg-gradient-to-r from-red-500/10 to-blue-500/10 backdrop-blur-md rounded-2xl p-8 border border-white/20"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full border border-white/30 mb-6"
              whileHover={{ scale: 1.05 }}
            >
              <CheckSquare size={20} className="text-red-300" />
              <span className="font-bold">Custom Engineering Available</span>
            </motion.div>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              WE CAN DO ANY CONSTRUCTION Y/D FABRICS AS PER YOUR REQUIREMENT
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { label: "GSM Range", value: "50 to 400+" },
                { label: "Width Range", value: '44" to 120"' },
                { label: "Yarn Counts", value: "7s to 100s" },
                { label: "Weave Types", value: "All Types" }
              ].map((spec, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 rounded-xl p-4 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-red-300 font-bold text-lg mb-1">{spec.value}</div>
                  <div className="text-blue-200 text-sm">{spec.label}</div>
                </motion.div>
              ))}
            </div>
            <motion.button
              className="group relative bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-red-500/25 transition-all duration-300 overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Request Custom Spec
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default StrategicPartnership2