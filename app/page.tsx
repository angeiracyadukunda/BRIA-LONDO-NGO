"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Heart, Users, Droplets, Brain, Apple, MapPin, Phone, Mail, Play } from "lucide-react"
import { motion, useScroll, useTransform, useInView } from "framer-motion"
import { fadeIn, staggerContainer, textVariant, slideIn, zoomIn } from "@/lib/animation-utils"
import { FloatingStats, FloatingActionButton, InnovativeCard } from "@/components/shared-components"
import { useRef } from "react"

export default function HomePage() {
  const { scrollY } = useScroll()
  const heroRef = useRef(null)
  const isHeroInView = useInView(heroRef)

  // Parallax effect for hero
  const heroY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3])

  return (
    <div className="min-h-screen bg-green-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      {/* Hero Section with Parallax */}
      <section ref={heroRef} className="relative h-[700px] bg-gradient-to-b from-green-400 to-white overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0">
          <Image
            src="/hero6.jpg?height=700&width=1920"
            alt="Community support in Central Africa"
            width={1920}
            height={700}
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent"></div>

        {/* Floating particles animation */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full"
              animate={{
                y: [-20, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10 h-full flex flex-col justify-center">
          <motion.div
            variants={staggerContainer(0.1, 0.1)}
            initial="hidden"
            animate={isHeroInView ? "show" : "hidden"}
            className="max-w-4xl"
          >
            <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="mb-6">
              <span className="bg-[#00A94F] text-white px-4 py-2 rounded-full text-sm font-medium">
                🌍 Humanitarian Aid Organization
              </span>
            </motion.div>

            <motion.h1
              variants={textVariant(0.4)}
              className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight"
            >
              Building Hope in{" "}
              <motion.span
                className="italic bg-gradient-to-r from-[#00A94F] to-[#F2C94C] bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
              >
                Central Africa
              </motion.span>
            </motion.h1>

            <motion.p
              variants={textVariant(0.6)}
              className="text-xl md:text-2xl text-white/90 mb-8 max-w-3xl leading-relaxed"
            >
              Empowering communities through sustainable development, clean water access, mental health support, and
              humanitarian aid across the Central African Republic.
            </motion.p>

            <motion.div variants={fadeIn("up", 0.8)} className="flex flex-col sm:flex-row gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-[#00A94F] hover:bg-[#009944] text-white px-8 py-4 text-lg rounded-full shadow-xl"
                >
                  Discover Our Impact
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-2 border-white hover:bg-white hover:text-[#00A94F] px-8 py-4 text-lg rounded-full backdrop-blur-sm"
                >
                  Join Our Mission
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Floating Stats */}
      <FloatingStats />

      {/* Areas of Intervention - Enhanced with Images */}
      <motion.section
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-20 bg-white mt-16"
      >
        <div className="container mx-auto px-4">
          <motion.div variants={textVariant(0.2)} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Areas of Impact</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive humanitarian programs designed to create lasting change in communities
            </p>
          </motion.div>

          <motion.div variants={staggerContainer(0.2, 0.1)} className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "WASH Programs",
                description: "Clean water access and sanitation facilities for sustainable community health",
                image: "/water.jpg?height=300&width=400",
                icon: Droplets,
                color: "#00A94F",
              },
              {
                title: "Mental Health",
                description: "Psychological support and trauma recovery services for community wellbeing",
                image: "/Healthcare.jpg?height=300&width=400",
                icon: Brain,
                color: "#9B59B6",
              },
              {
                title: "Food Safety",
                description: "Nutrition programs and food security initiatives to combat malnutrition",
                image: "/food.jpg?height=300&width=400",
                icon: Apple,
                color: "#F2994A",
              },
            ].map((item, index) => (
              <motion.div key={index} variants={zoomIn(0.1 * index, 0.6)}>
                <InnovativeCard
                  title={item.title}
                  description={item.description}
                  icon={item.icon}
                  image={item.image}
                  color={item.color}
                  buttonText="Learn More"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Mission Section with Enhanced Visuals */}
      <motion.section
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%2300A94F' fillOpacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div variants={slideIn("left", "tween", 0.2, 1)}>
              <div className="bg-[#00A94F] text-white inline-block px-4 py-2 text-sm font-medium mb-6 rounded-full">
                🤝 ABOUT BRIA LONDO
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Who We Are</h2>
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Bria Londo is a humanitarian organization founded to serve communities in the Central African
                  Republic. Based in the Fadama District of Birao, we work tirelessly to provide essential services and
                  support to those who need it most.
                </p>
                <p>
                  Our mission extends beyond immediate relief - we focus on building sustainable, resilient communities
                  that can thrive independently while maintaining their cultural identity and values.
                </p>
              </div>

              <motion.div className="mt-8 grid grid-cols-2 gap-6" variants={staggerContainer(0.1, 0.3)}>
                {[
                  { number: "2019", label: "Founded" },
                  { number: "5+", label: "Years Active" },
                  { number: "100%", label: "Community Focused" },
                  { number: "24/7", label: "Emergency Response" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={fadeIn("up", 0.1 * index)}
                    className="text-center p-4 bg-white rounded-lg shadow-sm"
                  >
                    <div className="text-2xl font-bold text-[#00A94F]">{stat.number}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeIn("up", 0.6)} className="mt-8">
                <Button className="bg-[#00A94F] hover:bg-[#009944] text-white px-8 py-4 text-lg rounded-full shadow-lg">
                  Learn Our Story
                </Button>
              </motion.div>
            </motion.div>

            <motion.div variants={slideIn("right", "tween", 0.4, 1)} className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/hero5.jpg?height=500&width=600"
                  alt="Bria Londo team working in the field"
                  width={600}
                  height={500}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                className="absolute -top-6 -right-6 bg-[#F2C94C] text-white p-4 rounded-full shadow-lg"
              >
                <Heart className="w-8 h-8" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, delay: 1 }}
                className="absolute -bottom-6 -left-6 bg-[#00A94F] text-white p-4 rounded-full shadow-lg"
              >
                <Users className="w-8 h-8" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

    {/* Enhanced Video/Impact Section */}
<motion.section
  variants={fadeIn("up", 0.2)}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  className="py-20 bg-white"
>
  <div className="container mx-auto px-4">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="relative group">
        <div className="aspect-video bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl overflow-hidden shadow-2xl relative">
          {/* Video element with fallback */}
          <video
            className="w-full h-full object-cover"
            poster="/hero4.jpg?height=400&width=600"
            preload="metadata"
            loop
            muted
            onClick={(e) => {
              const video = e.currentTarget as HTMLVideoElement;
              video.controls = true;
              video.play();
            }}
          >
            <source src="/videos/impact-story.mp4" type="video/mp4" />
            <source src="/videos/impact-story.webm" type="video/webm" />
            {/* Fallback content */}
            <div className="absolute inset-0 flex items-center justify-center text-white">
              Video not supported in your browser
            </div>
          </video>
          
          {/* Play button overlay */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="w-20 h-20 bg-[#00A94F] rounded-full flex items-center justify-center cursor-pointer shadow-2xl"
              onClick={(e) => {
                e.stopPropagation();
                const video = e.currentTarget.closest('div')?.previousElementSibling as HTMLVideoElement;
                if (video) {
                  video.controls = true;
                  video.play();
                  e.currentTarget.style.display = 'none';
                }
              }}
            >
              <Play className="w-8 h-8 text-white ml-1" />
            </motion.div>
          </div>

          {/* Video overlay info */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h3 className="text-lg font-semibold mb-1">Our Impact in Action</h3>
            <p className="text-sm text-white/80">See how we're transforming communities</p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -z-10 top-4 left-4 w-full h-full bg-[#00A94F]/20 rounded-2xl" />
      </motion.div>

      <motion.div variants={slideIn("right", "tween", 0.4, 1)}>
        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Stories of Hope & Resilience</h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Every project we undertake creates ripples of positive change. From providing clean water to entire
          villages to supporting trauma recovery, our work builds foundations for lasting transformation.
        </p>

        <div className="grid grid-cols-3 gap-6 mb-8">
          {[
            { number: "2,500+", label: "Lives Transformed", color: "#00A94F" },
            { number: "15", label: "Active Projects", color: "#F2994A" },
            { number: "5", label: "Communities", color: "#9B59B6" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={zoomIn(0.1 * index, 0.5)}
              className="text-center p-4 rounded-xl"
              style={{ backgroundColor: `${stat.color}10` }}
            >
              <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>
                {stat.number}
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div variants={fadeIn("up", 0.6)}>
          <Button className="bg-[#00A94F] hover:bg-[#009944] text-white px-8 py-4 text-lg rounded-full shadow-lg">
            View All Stories
          </Button>
        </motion.div>
      </motion.div>
    </div>
  </div>
</motion.section>

      {/* Rest of the sections with similar enhancements... */}
      {/* I'll continue with the remaining sections in the same enhanced style */}

      {/* Contact Section */}
      <motion.section
        id="contacts"
        variants={fadeIn("up", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-br from-green-50 to-blue-50"
      >
        <div className="container mx-auto px-4">
          <motion.div variants={textVariant(0.2)} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Ready to make a difference? Connect with our team and join our mission
            </p>
          </motion.div>

          <div className="max-w-6xl mx-auto">
            <motion.div
              variants={staggerContainer(0.2, 0.1)}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="grid lg:grid-cols-2">
                <motion.div
                  variants={slideIn("left", "tween", 0.2, 1)}
                  className="p-8 lg:p-12 bg-gradient-to-br from-[#00A94F] to-[#009944] text-white relative overflow-hidden"
                >
                  {/* Background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fillOpacity='0.1'%3E%3Cpath d='M20 20c0-11.046-8.954-20-20-20v20h20z'/%3E%3C/g%3E%3C/svg%3E")`,
                      }}
                    />
                  </div>

                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                    <div className="space-y-6">
                      {[
                        {
                          icon: MapPin,
                          title: "Headquarters",
                          content: "Fadama District, Birao, Central African Republic",
                        },
                        {
                          icon: MapPin,
                          title: "Planned Office",
                          content: "Bangui, Central African Republic",
                        },
                        {
                          icon: Phone,
                          title: "Phone",
                          content: "+236 XX XX XX XX",
                        },
                        {
                          icon: Mail,
                          title: "Email",
                          content: "info@brialondo.org",
                        },
                      ].map((item, index) => (
                        <motion.div
                          key={index}
                          variants={fadeIn("right", 0.1 * index)}
                          className="flex items-start space-x-4"
                        >
                          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                            <item.icon className="w-6 h-6" />
                          </div>
                          <div>
                            <p className="font-semibold mb-1">{item.title}</p>
                            <p className="text-white/80">{item.content}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                <motion.div variants={slideIn("right", "tween", 0.4, 1)} className="p-8 lg:p-12">
                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          id="firstName"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          id="lastName"
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                        Message
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#00A94F] focus:border-transparent transition-all resize-none"
                      ></textarea>
                    </div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button className="w-full bg-[#00A94F] hover:bg-[#009944] text-white py-4 text-lg rounded-xl shadow-lg">
                        Send Message
                      </Button>
                    </motion.div>
                  </form>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Enhanced Footer */}
      <footer className="bg-gradient-to-br from-[#00A94F] to-[#009944] text-white py-16 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='white' fillOpacity='0.1'%3E%3Cpath d='M30 30c0-16.569-13.431-30-30-30v30h30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative">
          {/* Newsletter Section */}
          <motion.div
            variants={fadeIn("up", 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-12 pb-12 border-b border-white/20"
          >
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">Stay Connected</h3>
                <p className="text-white/80 mb-4 text-lg">
                  Get the latest updates on our humanitarian work, field reports, and impact stories from Central
                  Africa.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white text-lg"
                />
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-[#F2C94C] hover:bg-[#F2994A] text-gray-900 px-8 py-4 rounded-full whitespace-nowrap text-lg font-semibold">
                    Subscribe
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Main Footer Content */}
          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8 mb-12"
          >
            <motion.div variants={fadeIn("up", 0.1)}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <Heart className="w-7 h-7 text-[#00A94F]" />
                </div>
                <span className="text-2xl font-bold">Bria Londo</span>
              </div>
              <p className="text-white/80 mb-6 leading-relaxed">
                Building hope and resilience in Central African communities through humanitarian aid and sustainable
                development.
              </p>
              <div className="flex space-x-3">
                {["twitter", "facebook", "linkedin"].map((social, index) => (
                  <motion.div
                    key={social}
                    whileHover={{ scale: 1.1, y: -2 }}
                    className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
                  >
                    <div className="w-5 h-5 bg-white rounded-sm" />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {[
              {
                title: "Navigation",
                links: ["Welcome", "Who We Are", "Achievements", "Bulletins"],
              },
              {
                title: "Programs",
                links: ["WASH", "Mental Health", "Food Safety", "Protection", "Education"],
              },
              {
                title: "Contact",
                links: [
                  "Office Hours: 8 AM - 5 PM",
                  "Fadama District, Birao",
                  "+236 XX XX XX XX",
                  "info@brialondo.org",
                ],
              },
            ].map((section, index) => (
              <motion.div key={section.title} variants={fadeIn("up", 0.1 * (index + 2))}>
                <h3 className="font-semibold mb-4 text-lg">{section.title}</h3>
                <ul className="space-y-3 text-white/80">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <Link href="#" className="hover:text-white transition-colors hover:underline">
                        {link}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="pt-8 border-t border-white/20 text-center text-white/60"
          >
            <p className="text-lg">&copy; 2024 Bria Londo NGO. All rights reserved. Made with ❤️ for humanity.</p>
          </motion.div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <FloatingActionButton />
    </div>
  )
}
