"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Heart, MapPin, Phone, Mail, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { fadeIn, staggerContainer } from "@/lib/animation-utils"

export default function Footer() {
  return (
    <footer className="">
      {/* Newsletter Section */}
      <motion.section
        variants={fadeIn("up", 0.1)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-16 border-b border-green-500/30"
      >
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Stay Connected</h3>
              <p className="text-green-100 mb-4">
                Subscribe to our newsletter for the latest updates on our humanitarian work, field reports, and impact
                stories from Central Africa.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-300"
              />
              <Button className="bg-green-500 hover:bg-green-400 text-white px-6 py-3 rounded-full whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Main Footer Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8 mb-8"
          >
            {/* Organization Info */}
            <motion.div variants={fadeIn("up", 0.1)}>
              <div className="flex items-center space-x-3 mb-6">
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  className="w-12 h-12 bg-white rounded-full flex items-center justify-center"
                >
                  <Heart className="w-6 h-6 text-green-600" />
                </motion.div>
                <span className="text-2xl font-bold">Bria Londo</span>
              </div>
              <p className="text-green-100 mb-6">
                Building hope and resilience in Central African communities through humanitarian aid and sustainable
                development.
              </p>
              <div className="flex space-x-3">
                {[Facebook, Twitter, Linkedin, Instagram].map((Icon, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.2, y: -2 }}
                    className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={fadeIn("up", 0.2)}>
              <h3 className="font-bold text-lg mb-6">Quick Links</h3>
              <ul className="space-y-3 text-green-100">
                {[
                  { name: "About Us", href: "/who-we-are" },
                  { name: "Our Work", href: "/areas-of-intervention" },
                  { name: "Achievements", href: "/achievements" },
                  { name: "News & Updates", href: "/bulletins" },
                  { name: "Contact", href: "/contacts" },
                ].map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 5 }}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Programs */}
            <motion.div variants={fadeIn("up", 0.3)}>
              <h3 className="font-bold text-lg mb-6">Our Programs</h3>
              <ul className="space-y-3 text-green-100">
                {[
                  { name: "WASH", href: "/areas/wash" },
                  { name: "Mental Health", href: "/areas/mental-health" },
                  { name: "Food Safety", href: "/areas/food-safety" },
                  { name: "Protection", href: "/areas/protection" },
                  { name: "Education", href: "/areas/education" },
                ].map((link, index) => (
                  <motion.li key={index} whileHover={{ x: 5 }}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={fadeIn("up", 0.4)}>
              <h3 className="font-bold text-lg mb-6">Contact Info</h3>
              <ul className="space-y-4 text-green-100">
                <li className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 mt-1 flex-shrink-0 text-green-300" />
                  <div>
                    <p className="font-medium text-white">Headquarters</p>
                    <p className="text-sm">Fadama District, Birao</p>
                    <p className="text-sm">Central African Republic</p>
                  </div>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 flex-shrink-0 text-green-300" />
                  <span>+236 XX XX XX XX</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 flex-shrink-0 text-green-300" />
                  <span>info@brialondo.org</span>
                </li>
              </ul>
              <motion.div whileHover={{ scale: 1.05 }} className="mt-6">
                <Button className="bg-white/20 hover:bg-white/30 text-white border-white/30 rounded-full px-6">
                  Get Directions
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="pt-8 border-t border-green-500/30 flex flex-col md:flex-row justify-between items-center"
          >
            <p className="text-green-200 mb-4 md:mb-0">
              &copy; 2024 Bria Londo NGO. All rights reserved. | Building hope across Central Africa.
            </p>
            <div className="flex space-x-6 text-green-200">
              <Link href="#" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="#" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </footer>
  )
}
