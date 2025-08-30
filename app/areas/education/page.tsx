"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { staggerContainer, textVariant } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { GraduationCap, BookOpen, Users, Building, Award, ArrowRight, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  EnhancedServiceCard,
  EnhancedProgramCard,
  EnhancedImpactCounter,
  EnhancedProgramHero,
  EnhancedTestimonial,
} from "@/components/program-components"

export default function EducationPage() {
  const color = "#8B5CF6" // Purple theme for education

  const services = [
    {
      title: "Emergency Education",
      description: "Providing temporary learning spaces and educational materials in crisis situations",
      icon: <GraduationCap className="w-6 h-6" />,
      image:
        "https://images.unsplash.com/photo-1560654357-335198608ca1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      stats: "600+ children reached",
      category: "Crisis Response",
    },
    {
      title: "School Infrastructure",
      description: "Building and rehabilitating classrooms, libraries, and educational facilities",
      icon: <Building className="w-6 h-6" />,
      image:
        "https://images.unsplash.com/photo-1517588929468-a953af999615?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      stats: "15 schools supported",
      category: "Infrastructure",
    },
    {
      title: "Teacher Training",
      description: "Capacity building for educators in emergency education contexts and modern teaching methods",
      icon: <Users className="w-6 h-6" />,
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      stats: "50+ teachers trained",
      category: "Capacity Building",
    },
    {
      title: "Literacy Programs",
      description: "Adult literacy and numeracy programs for community members who missed formal education",
      icon: <BookOpen className="w-6 h-6" />,
      image:
        "https://images.unsplash.com/photo-1515378791036-0648a3677b04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      stats: "200+ adults enrolled",
      category: "Adult Education",
    },
  ]

  const programs = [
    {
      title: "Fadama Primary School Rehabilitation",
      location: "Fadama District",
      beneficiaries: "400+ children",
      status: "Completed",
      date: "2023",
      image:
        "https://images.unsplash.com/photo-1623057854449-65e48e11494a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description:
        "Complete renovation of primary school facilities including new classrooms, library, and playground, creating a safe and conducive learning environment for children.",
    },
    {
      title: "Teacher Training Initiative",
      location: "Ouaka Region",
      beneficiaries: "50+ teachers",
      status: "Ongoing",
      date: "2024",
      image:
        "https://images.unsplash.com/photo-1585432413374-a59c2a240311?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description:
        "Comprehensive training program for teachers in emergency education contexts and child-friendly teaching methods, improving education quality across the region.",
    },
    {
      title: "Adult Literacy Campaign",
      location: "Multiple Communities",
      beneficiaries: "200+ adults",
      status: "Ongoing",
      date: "2024",
      image:
        "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      description:
        "Community-based literacy program targeting adults who missed formal education opportunities, empowering them with essential reading and writing skills.",
    },
  ]

  const impact = [
    { number: "600+", label: "Children in School", icon: <GraduationCap className="w-8 h-8" /> },
    { number: "15", label: "Schools Supported", icon: <Building className="w-8 h-8" /> },
    { number: "50+", label: "Teachers Trained", icon: <Users className="w-8 h-8" /> },
    { number: "200+", label: "Adults in Literacy", icon: <BookOpen className="w-8 h-8" /> },
  ]

  return (
    <div className="min-h-screen bg-white">
      <PageHeader title="Education Programs" subtitle="Empowering communities through learning and knowledge" />

      {/* Enhanced Hero Section */}
      <EnhancedProgramHero
        title="Education Programs"
        subtitle="Learning for Life and Growth"
        description={[
          "Education is a fundamental human right and a powerful tool for breaking cycles of poverty and conflict. In the Central African Republic, years of instability have disrupted education systems, leaving many children and adults without access to quality learning opportunities.",
          "Our education programs focus on providing immediate educational support while building sustainable learning systems that can withstand future challenges. We believe that education is key to building peaceful, prosperous communities.",
        ]}
        image="https://images.unsplash.com/photo-1560654357-335198608ca1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
        icon={<GraduationCap className="w-8 h-8" />}
        color={color}
        buttonText="Support Education"
        decorativeIcon={<Lightbulb className="w-8 h-8" />}
        decorativeText={["Knowledge", "& Growth"]}
      />

      {/* Enhanced Impact Numbers */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-purple-100">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Education Impact</h2>
            <div className="w-24 h-1 mx-auto mb-6" style={{ backgroundColor: color }}></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our education programs have opened doors to learning for hundreds of children and adults across the
              Central African Republic.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-4 gap-8"
          >
            {impact.map((item, index) => (
              <EnhancedImpactCounter key={index} impact={item} index={index} color={color} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Education Programs</h2>
            <div className="w-24 h-1 mx-auto mb-6" style={{ backgroundColor: color }}></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Comprehensive educational interventions addressing immediate needs and long-term capacity building.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8"
          >
            {services.map((service, index) => (
              <EnhancedServiceCard key={index} service={service} index={index} color={color} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Programs */}
      <section className="py-20 bg-gradient-to-br from-purple-50 to-purple-100">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Current Initiatives</h2>
            <div className="w-24 h-1 mx-auto mb-6" style={{ backgroundColor: color }}></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our ongoing education projects across the Central African Republic.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8"
          >
            {programs.map((program, index) => (
              <EnhancedProgramCard key={index} program={program} index={index} color={color} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Testimonial */}
      <EnhancedTestimonial
        quote="With the new classroom and learning materials, our children are excited about education again. Attendance has improved by 60% in just three months, and we're seeing real progress in their learning."
        author="School Director"
        role="Ouaka Region"
        icon={<Award className="w-8 h-8" />}
        color={color}
      />

      {/* Enhanced Call to Action */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: color }}>
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1560654357-335198608ca1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
            alt="Background"
            fill
            className="object-cover opacity-10"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center text-white max-w-4xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Invest in Education</h2>
            <p className="text-xl mb-10 text-purple-100 leading-relaxed">
              Education transforms lives and communities. Your support helps us provide quality learning opportunities
              and build a brighter future for children and adults in the Central African Republic.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-4 rounded-full text-lg font-semibold">
                  Donate Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 rounded-full text-lg font-semibold"
                >
                  Partner With Us
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
