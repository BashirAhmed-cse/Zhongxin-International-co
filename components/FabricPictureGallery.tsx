"use client"
import { AnimatePresence, motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { ZoomIn, Ruler, Info, ArrowLeft, ArrowRight, Grid, Download, Share2 } from "lucide-react"
import { useState, useEffect } from "react"

const FabricPictureGallery = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedImage, setSelectedImage] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 1.2, ease: "easeOut" }
    }
  }

  const imageVariants = {
    hidden: { scale: 1.3, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1.5, ease: "easeOut" }
    }
  }

  const fabricImages = [
    {
      id: 1,
      src: "/febrics/1.png",
      title: "TWILL MELANGE",
      specs: "40x40/110x70 • 57/58\"",
      construction: "100% COTTON YARN DYED TWILL MELANGE",
      description: "Premium cotton twill with melange effect",
      category: "Cotton"
    },
    {
      id: 2,
      src: "/febrics/2.png",
      title: "FLANNEL WITH MELANGE",
      specs: "64x54/21x21 • W-57/58\"",
      construction: "100% COTTON YARN DYED POPLIN",
      description: "Soft and warm flannel fabric",
      category: "Cotton"
    },
    {
      id: 3,
      src: "/febrics/3.png",
      title: "DOBBY",
      specs: "60x60/130x110 • W-57/58\"",
      construction: "100% COTTON YARN DYED DOBBY",
      description: "Textured dobby weave pattern",
      category: "Cotton"
    },
    {
      id: 4,
      src: "/febrics/4.png",
      title: "FLANNEL",
      specs: "110x80/32x21 • W-57/58\"",
      construction: "60% COTTON 40% POLY",
      description: "Soft and warm flannel fabric",
      category: "Blend"
    },
    {
      id: 5,
      src: "/febrics/5.png",
      title: "MELANGE",
      specs: "40x40/140x90 • W-57/58\"",
      construction: "100% COTTON YARN DYED",
      description: "Beautiful melange color effect",
      category: "Cotton"
    },
    {
      id: 6,
      src: "/febrics/6.png",
      title: "TWILL WEAVE",
      specs: "32x32/80x70 • W-57/58\"",
      construction: "100% RAYON YARN DYED",
      description: "Soft drape and vibrant colors",
      category: "Rayon"
    },
    {
      id: 7,
      src: "/febrics/7.png",
      title: "HERRINGBONE PEACH MELANGE",
      specs: "120x80/40x40 • W-57/58\"",
      construction: "100% COTTON YARN DYED",
      description: "Herringbone pattern with peach finish",
      category: "Cotton"
    },
    {
      id: 8,
      src: "/febrics/8.png",
      title: "HERRINGBONE PEACH MELANGE",
      specs: "120x80/40x40 • W-57/58\"",
      construction: "100% COTTON YARN DYED",
      description: "Herringbone pattern with peach finish",
      category: "Cotton"
    },
    {
      id: 9,
      src: "/febrics/9.png",
      title: "YARN DYED FLANNEL, PEACH FINISH",
      specs: "21x21/72x60 • W-57/58\"",
      construction: "60% COTTON 40% POLYESTER",
      description: "Soft peach finish flannel",
      category: "Blend"
    },
    {
      id: 10,
      src: "/febrics/10.png",
      title: "PEACH FINISH",
      specs: "40x40/120x80 • W-57/58\"",
      construction: "100% COTTON YARN DYED",
      description: "Smooth peach finish fabric",
      category: "Cotton"
    },
    {
      id: 11,
      src: "/febrics/11.png",
      title: "FLANNEL WITH DOBBY",
      specs: "72x60/21x21 • W-57/58\"",
      construction: "100% COTTON YARN DYED",
      description: "Dobby pattern on flannel",
      category: "Cotton"
    },
    {
      id: 12,
      src: "/febrics/12.png",
      title: "YARN DYED TWILL",
      specs: "120x80/40x40 • GSM-120",
      construction: "100% YARN DYED TWILL",
      description: "Classic twill weave",
      category: "Cotton"
    },
    {
      id: 13,
      src: "/febrics/13.png",
      title: "JACQUARD",
      specs: "50x50/140x100 • W-57/58\"",
      construction: "100% COTTON YARN DYED",
      description: "Intricate jacquard pattern",
      category: "Cotton"
    },
    {
      id: 14,
      src: "/febrics/14.png",
      title: "SPANDEX CHIFFON",
      specs: "250x100/75Dx75D+20D • W-57/58\"",
      construction: "97% POLYESTER 3% SPANDEX",
      description: "Stretchy chiffon fabric",
      category: "Technical"
    },
    {
      id: 15,
      src: "/febrics/15.png",
      title: "COTTON YARN DYED DOBBY",
      specs: "40x40/130x80 • W-57/58\"",
      construction: "100% COTTON YARN DYED DOBBY",
      description: "Cotton dobby weave",
      category: "Cotton"
    },
    {
      id: 16,
      src: "/febrics/16.png",
      title: "RAYON CRAP PRINT",
      specs: "80x50/30x24 • W-53/54\"",
      construction: "100% RAYON CRAP PRINT",
      description: "Printed rayon fabric",
      category: "Rayon"
    },
    {
      id: 17,
      src: "/febrics/17.png",
      title: "RAYON PRINT",
      specs: "60x60/90x88 • W-53/54\"",
      construction: "100% RAYON PRINT",
      description: "Printed rayon fabric",
      category: "Rayon"
    },
    {
      id: 18,
      src: "/febrics/18.png",
      title: "POLYESTER AOP PRINT",
      specs: "138x85/100Dx100D",
      construction: "100% POLYESTER AOP PRINT",
      description: "All-over print polyester",
      category: "Polyester"
    },
    {
      id: 19,
      src: "/febrics/19.png",
      title: "POLYESTER AOP PRINT",
      specs: "222x85/75Dx75D",
      construction: "100% POLYESTER AOP PRINT",
      description: "All-over print polyester",
      category: "Polyester"
    },
    {
      id: 20,
      src: "/febrics/20.png",
      title: "COTTON Y/D SLUB",
      specs: "(40x40)+21 Slub/120x88 • W-57/58\"",
      construction: "100% COTTON Y/D SLUB",
      description: "Slub texture cotton",
      category: "Cotton"
    },
  ]

  // Fix for duplicate image issue
  useEffect(() => {
    // Ensure all images have unique IDs and paths
    const uniqueImages = fabricImages.filter((image, index, self) =>
      index === self.findIndex((img) => img.id === image.id)
    )
    if (uniqueImages.length !== fabricImages.length) {
      console.warn("Duplicate images found in fabric gallery")
    }
  }, [])

  const nextImage = () => {
    setSelectedImage((prev) => (prev + 1) % fabricImages.length)
  }

  const prevImage = () => {
    setSelectedImage((prev) => (prev - 1 + fabricImages.length) % fabricImages.length)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextImage()
      if (e.key === 'ArrowLeft') prevImage()
      if (e.key === 'Escape') setIsFullscreen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.target as HTMLImageElement
    target.src = '/febrics/fallback.png' // Create a fallback image
  }

  const categoryColors = {
    "Cotton": "from-red-500 to-red-600",
    "Blend": "from-blue-500 to-blue-600", 
    "Rayon": "from-purple-500 to-purple-600",
    "Polyester": "from-green-500 to-green-600",
    "Technical": "from-cyan-500 to-cyan-600"
  }

  return (
    <section id="fabric-picture-gallery" className="relative min-h-screen py-20 md:py-32 bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 overflow-hidden">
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
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Grid size={20} className="text-red-300" />
            <span className="font-semibold">Fabric Visual Gallery</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: 0.3, duration: 1 }}
          >
            FABRIC
            <span className="block bg-gradient-to-r from-red-300 via-white to-blue-300 bg-clip-text text-transparent">
              VISUAL GALLERY
            </span>
          </motion.h2>
          
          <motion.p 
            className="text-xl text-blue-100 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            Explore our premium collection of woven fabrics through high-resolution visuals. 
            Click on any thumbnail to view detailed specifications and construction details.
          </motion.p>
        </motion.div>

        {/* Main Gallery */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="space-y-8"
        >
          {/* Current Image Display */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
            <div className="relative h-80 md:h-96 lg:h-[500px] overflow-hidden">
              <motion.img
                key={selectedImage}
                src={fabricImages[selectedImage].src}
                alt={fabricImages[selectedImage].title}
                className="w-full h-full object-cover cursor-zoom-in"
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                onError={handleImageError}
                onClick={() => setIsFullscreen(true)}
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              {/* Navigation Controls */}
              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md rounded-full p-3 border border-white/30 hover:bg-white/30 transition-all duration-300 group"
              >
                <ArrowLeft className="w-6 h-6 text-white group-hover:text-red-300" />
              </button>
              
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-md rounded-full p-3 border border-white/30 hover:bg-white/30 transition-all duration-300 group"
              >
                <ArrowRight className="w-6 h-6 text-white group-hover:text-blue-300" />
              </button>

              {/* Image Info */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="bg-black/60 backdrop-blur-md rounded-xl p-4 border border-white/20">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-white font-bold text-lg md:text-xl mb-1">
                        {fabricImages[selectedImage].title}
                      </h3>
                      <p className="text-blue-300 text-sm mb-1">
                        {fabricImages[selectedImage].construction}
                      </p>
                      <p className="text-red-300 text-sm font-medium">
                        {fabricImages[selectedImage].specs}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${categoryColors[fabricImages[selectedImage].category as keyof typeof categoryColors] || 'from-gray-500 to-gray-600'} text-white`}>
                        {fabricImages[selectedImage].category}
                      </span>
                      <div className="bg-white/20 rounded-full px-3 py-1">
                        <span className="text-white text-sm font-medium">
                          {selectedImage + 1}/{fabricImages.length}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="absolute top-4 right-4 flex gap-2">
                <motion.button
                  className="bg-white/20 backdrop-blur-md rounded-full p-3 border border-white/30 hover:bg-white/30 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsFullscreen(true)}
                >
                  <ZoomIn className="w-5 h-5 text-white" />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Thumbnail Grid */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-4">
            <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {fabricImages.map((image, index) => (
                <motion.button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                    selectedImage === index 
                      ? 'border-red-400 shadow-lg shadow-red-500/25 scale-105' 
                      : 'border-white/20 hover:border-white/40'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    onError={handleImageError}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t from-black/60 to-transparent ${
                    selectedImage === index ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  } transition-opacity`} />
                  <div className="absolute bottom-1 left-1 right-1">
                    <p className="text-white text-[10px] font-semibold truncate leading-tight">
                      {image.title.split(' ')[0]}
                    </p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Fullscreen Modal */}
        <AnimatePresence>
          {isFullscreen && (
            <motion.div
              className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFullscreen(false)}
            >
              <motion.div
                className="relative max-w-6xl max-h-[90vh] w-full"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={fabricImages[selectedImage].src}
                  alt={fabricImages[selectedImage].title}
                  className="w-full h-full object-contain rounded-lg"
                  onError={handleImageError}
                />
                <button
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 border border-white/30 hover:bg-white/30 transition-all"
                  onClick={() => setIsFullscreen(false)}
                >
                  <span className="text-white text-lg font-bold">×</span>
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <div className="inline-flex flex-col items-center gap-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 max-w-2xl">
            <h3 className="text-2xl font-bold text-white mb-2">
              Need Physical Samples?
            </h3>
            <p className="text-blue-100 text-center mb-6">
              Request physical fabric samples with detailed specifications for your project evaluation
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                className="group relative bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:shadow-red-500/25 transition-all duration-300 overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Request Samples
                  <motion.div
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Download className="w-5 h-5" />
                  </motion.div>
                </span>
              </motion.button>
              <motion.button
                className="group relative bg-white/10 backdrop-blur-md text-white px-8 py-4 rounded-xl font-bold border border-white/20 hover:border-white/40 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center gap-2">
                  Contact Expert
                  <Ruler className="w-5 h-5" />
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FabricPictureGallery