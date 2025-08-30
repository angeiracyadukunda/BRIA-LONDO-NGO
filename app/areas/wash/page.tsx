"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { fadeIn, staggerContainer, textVariant } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import {
  EnhancedServiceCard,
  EnhancedProgramCard,
  EnhancedImpactCounter,
  EnhancedProgramHero,
  EnhancedTestimonial,
} from "@/components/program-components"
import { Droplets, Users, CheckCircle, Target, Waves, Heart } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

export default function WASHPage() {
  const { scrollY } = useScroll()
  const washRef = useRef(null)

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  const activities = [
    {
      title: "Water Infrastructure",
      description: "Construction and rehabilitation of boreholes, wells, and water distribution systems",
      icon: <Droplets className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Water+Infrastructure",
      stats: "40+ wells built",
      category: "Infrastructure",
    },
    {
      title: "Hygiene Kits Distribution",
      description: "Providing soap, buckets, menstrual hygiene products, and water purification tablets",
      icon: <Users className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Hygiene+Kits",
      stats: "5,000+ kits distributed",
      category: "Distribution",
    },
    {
      title: "Sanitation Facilities",
      description: "Building latrines, handwashing stations, and waste management systems",
      icon: <CheckCircle className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Sanitation",
      stats: "200+ facilities built",
      category: "Sanitation",
    },
    {
      title: "Community Education",
      description: "Training programs on hygiene practices and water safety",
      icon: <Target className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Education",
      stats: "1,000+ people trained",
      category: "Education",
    },
  ]

  const projects = [
    {
      title: "Birao Water Well Project",
      location: "Birao District",
      beneficiaries: "500+ families",
      status: "Completed",
      date: "2023",
      image: "/placeholder.svg?height=300&width=400&text=Birao+Well",
      description:
        "Successfully drilled and equipped a new water well providing clean water access to over 500 families in the Birao district, reducing water collection time from 3 hours to 15 minutes daily.",
    },
    {
      title: "Fadama Sanitation Initiative",
      location: "Fadama District",
      beneficiaries: "300+ families",
      status: "Ongoing",
      date: "2024",
      image: "/placeholder.svg?height=300&width=400&text=Fadama+Sanitation",
      description:
        "Construction of community latrines and handwashing facilities to improve sanitation conditions and reduce waterborne diseases by 70% in the target communities.",
    },
    {
      title: "Hygiene Education Campaign",
      location: "Multiple Communities",
      beneficiaries: "1,000+ people",
      status: "Ongoing",
      date: "2024",
      image: "/placeholder.svg?height=300&width=400&text=Hygiene+Education",
      description:
        "Community-wide education program on hygiene practices and disease prevention, training local health promoters to ensure sustainable behavior change.",
    },
  ]

  const impact = [
    { number: "40+", label: "Water Sources Built", icon: <Droplets className="w-8 h-8" /> },
    { number: "2500+", label: "People with Clean Water", icon: <Users className="w-8 h-8" /> },
    { number: "15", label: "Communities Served", icon: <Target className="w-8 h-8" /> },
    { number: "5000+", label: "Hygiene Kits Distributed", icon: <CheckCircle className="w-8 h-8" /> },
  ]

  const washColor = "#2196F3"

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="WASH Programs"
        subtitle="Ensuring access to clean water, proper sanitation, and hygiene education for sustainable community health across Central Africa"
      />

      {/* Enhanced Hero Section */}
      <EnhancedProgramHero
        title="WASH Programs"
        subtitle="Water, Sanitation & Hygiene"
        description={[
          "Access to safe water, adequate sanitation, and proper hygiene practices are fundamental human rights and essential for health, dignity, and development. In the Central African Republic, millions lack these basic services, leading to preventable diseases and hardship.",
          "Our WASH programs focus on sustainable solutions that not only provide immediate relief but also build long-term resilience in communities across the country, ensuring lasting impact for generations to come.",
        ]}
        image="/placeholder.svg?height=500&width=600&text=WASH+Program"
        icon={<Droplets className="w-8 h-8" />}
        color={washColor}
        buttonText="Support Our WASH Programs"
        decorativeIcon={<Waves className="w-8 h-8" />}
        decorativeText={["Clean Water", "For Everyone"]}
      />

      {/* Enhanced Impact Numbers */}
      <section ref={washRef} className="py-20 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 right-10 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-10 w-40 h-40 bg-green-500/5 rounded-full blur-3xl"
        />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <Droplets className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2">💧 WASH Impact</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Transforming Communities</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Since launching our WASH programs, we've made significant progress in improving water access and
              sanitation across Central African Republic, creating healthier and more resilient communities.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {impact.map((item, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedImpactCounter impact={item} index={index} color={washColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Activities */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%232196F3' fillOpacity='0.1'%3E%3Cpath d='M40 40c0-22.091-17.909-40-40-40v40h40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-green-500 hover:bg-green-600 text-white px-4 py-2">🎯 Our Activities</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Comprehensive WASH Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              We implement integrated WASH solutions that address immediate needs while building sustainable systems for
              long-term community resilience and health.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {activities.map((activity, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedServiceCard service={activity} index={index} color={washColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Current Projects */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2">🚧 Active Projects</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Current & Recent Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Explore our ongoing and completed WASH projects across the Central African Republic, each designed to
              create lasting positive change in communities.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {projects.map((project, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedProgramCard program={project} index={index} color={washColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Testimonial */}
      <EnhancedTestimonial
        quote="The new well has transformed our daily lives. Children no longer miss school to fetch water, and waterborne illnesses have decreased by 85%. Our community is healthier and more productive than ever before."
        author="Marie Konate"
        role="Community Leader, Birao"
        icon={<Heart className="w-8 h-8" />}
        color={washColor}
      />

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='white' fillOpacity='0.1'%3E%3Cpath d='M30 30c0-16.569-13.431-30-30-30v30h30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Help Us Expand WASH Access</h2>
            <p className="text-xl mb-10 text-blue-100 leading-relaxed">
              Your support can help us bring clean water, proper sanitation, and hygiene education to more communities
              in need. Every contribution makes a difference in someone's life and creates lasting change.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full text-lg font-semibold shadow-lg">
                  Donate Now
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm"
                >
                  Partner With Us
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
