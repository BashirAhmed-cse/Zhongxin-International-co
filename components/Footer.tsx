import { Mail, MapPin, Phone, Building2, Globe, Heart } from 'lucide-react'
import React from 'react'

const Footer = () => {
  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-red-900 to-blue-900 border-t border-white/20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)] bg-[length:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />
        </div>
        
        {/* Floating Elements */}
        <div className="absolute bottom-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-red-500/5 to-red-600/5 rounded-full blur-xl" />
        <div className="absolute top-1/3 right-1/4 w-40 h-40 bg-gradient-to-r from-blue-500/5 to-blue-600/5 rounded-full blur-xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 z-10">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">ZX</span>
              </div>
              <div>
                <span className="font-bold text-white text-xl">Zhongxin International</span>
                <p className="text-blue-100 text-sm">Company Ltd.</p>
              </div>
            </div>
            <p className="text-blue-100 leading-relaxed mb-4">
              Leading international company committed to excellence, quality, and social responsibility through our comprehensive CSR initiatives.
            </p>
            <div className="flex items-center gap-2 text-blue-200 text-sm">
              <Heart className="w-4 h-4 text-red-300" />
              <span>Committed to Social Good</span>
            </div>
          </div>

          {/* Global Offices */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-red-300" />
              Global Offices
            </h4>
            <ul className="space-y-4 text-blue-100">
              <li>
                <p className="font-medium text-white text-sm mb-1">Bangladesh Office</p>
                <p className="text-xs leading-relaxed">
                  38 Sonargoan Janapath, Sector-11<br />
                  Uttara, Dhaka-1230
                </p>
              </li>
              <li>
                <p className="font-medium text-white text-sm mb-1">Hong Kong Office</p>
                <p className="text-xs leading-relaxed">
                  Flat-D1, Tsim Sha Tsui Mansion<br />
                  Kowloon
                </p>
              </li>
              <li>
                <p className="font-medium text-white text-sm mb-1">China Office</p>
                <p className="text-xs leading-relaxed">
                  Qiang Sheng Building<br />
                  Pudong, Shanghai
                </p>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-6 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-red-300" />
              Company
            </h4>
            <ul className="space-y-3 text-blue-100">
              <li>
                <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
                  Certifications
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
                  CSR Initiatives
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
                  Quality Standards
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
                  Contact Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-white text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <Phone className="w-5 h-5 text-red-300 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-white font-medium">Bangladesh Office</p>
                  <p className="text-blue-100">Tel: 88-02-48957263</p>
                  <p className="text-blue-100 text-xs">Cell: +88 01735105927</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <Mail className="w-5 h-5 text-red-300 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-white font-medium">Email</p>
                  <p className="text-blue-100">info@zhongxinintl.com</p>
                  <p className="text-blue-100 text-xs">rased@zhongxinintl.com</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-red-300 mt-0.5 group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-white font-medium">Headquarters</p>
                  <p className="text-blue-100 text-xs leading-relaxed">
                    38 Sonargoan Janapath, Sector-11<br />
                    Uttara, Dhaka-1230, Bangladesh
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 pt-8 flex flex-col lg:flex-row justify-between items-center text-sm">
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-4 lg:mb-0">
            <p className="text-blue-100 text-center">
              &copy; 2025 Zhongxin International Company Ltd. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-blue-200">
              <div className="w-1 h-1 bg-blue-400 rounded-full" />
              <span>Committed to Excellence</span>
              <div className="w-1 h-1 bg-blue-400 rounded-full" />
            </div>
          </div>
          
          <div className="flex gap-6 text-blue-100">
            <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
              Terms of Service
            </a>
            <a href="#" className="hover:text-red-300 transition-colors duration-200 text-sm">
              Sitemap
            </a>
          </div>
        </div>

        {/* CSR Badge */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20">
            <Heart className="w-4 h-4 text-red-300" />
            <span className="text-blue-100 text-sm">Proudly supporting education, healthcare, and community welfare</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer