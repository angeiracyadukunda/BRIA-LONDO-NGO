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
import { Shield, Users, Heart, Scale, UserCheck, Handshake } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

export default function ProtectionPage() {
  const { scrollY } = useScroll()
  const protectionRef = useRef(null)

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  const services = [
    {
      title: "Child Protection",
      description:
        "Safeguarding children from violence, exploitation, and abuse through safe spaces and support services",
      icon: <Heart className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Child+Protection",
      stats: "300+ children protected",
      category: "Child Safety",
    },
    {
      title: "GBV Prevention & Response",
      description: "Preventing gender-based violence and providing comprehensive support to survivors",
      icon: <Shield className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=GBV+Prevention",
      stats: "150+ survivors supported",
      category: "GBV Response",
    },
    {
      title: "Legal Aid & Advocacy",
      description: "Providing legal assistance and advocating for human rights and civil protection",
      icon: <Scale className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Legal+Aid",
      stats: "200+ cases handled",
      category: "Legal Support",
    },
    {
      title: "Community Protection",
      description: "Building community-based protection mechanisms and early warning systems",
      icon: <Users className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Community+Protection",
      stats: "20+ communities trained",
      category: "Community Safety",
    },
  ]

  const programs = [
    {
      title: "Child Safe Spaces Program",
      location: "Fadama & Birao",
      beneficiaries: "300+ children",
      status: "Ongoing",
      date: "2024",
      image: "/placeholder.svg?height=300&width=400&text=Safe+Spaces",
      description:
        "Creating safe environments where children can play, learn, and receive psychosocial support while being protected from harm. The program includes recreational activities, educational support, and trauma counseling.",
    },
    {
      title: "GBV Survivor Support Network",
      location: "Multiple Communities",
      beneficiaries: "150+ survivors",
      status: "Ongoing",
      date: "2023-2024",
      image: "/placeholder.svg?height=300&width=400&text=GBV+Support",
      description:
        "Comprehensive support services for GBV survivors including counseling, medical care, legal assistance, and economic empowerment programs to help survivors rebuild their lives with dignity.",
    },
    {
      title: "Community Protection Training",
      location: "Ouaka Region",
      beneficiaries: "100+ community leaders",
      status: "Completed",
      date: "2023",
      image: "/placeholder.svg?height=300&width=400&text=Protection+Training",
      description:
        "Training community leaders and volunteers in protection principles and response mechanisms, building local capacity to identify, prevent, and respond to protection risks.",
    },
  ]

  const impact = [
    { number: "500+", label: "People Protected", icon: <Shield className="w-8 h-8" /> },
    { number: "300+", label: "Children in Safe Spaces", icon: <Heart className="w-8 h-8" /> },
    { number: "150+", label: "GBV Survivors Supported", icon: <UserCheck className="w-8 h-8" /> },
    { number: "20", label: "Protection Programs", icon: <Users className="w-8 h-8" /> },
  ]

  const protectionColor = "#E91E63"

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="Protection Programs"
        subtitle="Safeguarding human rights and dignity for vulnerable populations through comprehensive protection services and community empowerment"
      />

      {/* Enhanced Hero Section */}
      <EnhancedProgramHero
        title="Protection Programs"
        subtitle="Safety, Rights, and Dignity"
        description={[
          "Protection is at the heart of humanitarian action. In the Central African Republic, ongoing conflict and instability have left many vulnerable to violence, exploitation, and abuse, particularly children, women, and marginalized groups.",
          "Our protection programs work to prevent harm, respond to violations, and build systems that uphold human rights and dignity for all. We focus on creating safe environments and empowering communities to protect their most vulnerable members.",
        ]}
        image="/placeholder.svg?height=500&width=600&text=Protection+Program"
        icon={<Shield className="w-8 h-8" />}
        color={protectionColor}
        buttonText="Support Protection Programs"
        decorativeIcon={<Handshake className="w-8 h-8" />}
        decorativeText={["Safe", "Communities"]}
      />

      {/* Enhanced Impact Numbers */}
      <section ref={protectionRef} className="py-20 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 right-10 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-10 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl"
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
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2">🛡️ Protection Impact</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Creating Safe Environments</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Our protection programs have created safer environments and supported hundreds of vulnerable individuals,
              building resilient communities that can protect their most at-risk members.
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
                <EnhancedImpactCounter impact={item} index={index} color={protectionColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Services */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-pink-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23E91E63' fillOpacity='0.1'%3E%3Cpath d='M40 40c0-22.091-17.909-40-40-40v40h40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2">💝 Our Services</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Comprehensive Protection Services</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              We provide holistic protection services addressing the diverse needs of vulnerable populations, from
              immediate safety to long-term empowerment and resilience building.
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
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedServiceCard service={service} index={index} color={protectionColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Programs */}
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
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2">🏃‍♀️ Active Programs</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Current Protection Initiatives</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Our ongoing protection initiatives across the Central African Republic, each designed to address specific
              protection risks and build community resilience.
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
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedProgramCard program={program} index={index} color={protectionColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Testimonial */}
      <EnhancedTestimonial
        quote="The safe space program gave my children a place to heal and play again after experiencing trauma. They've regained their confidence and are now helping other children in our community. This program saved our family."
        author="Fatima Ousmane"
        role="Mother of Three, Fadama District"
        icon={<Heart className="w-8 h-8" />}
        color={protectionColor}
      />

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-to-br from-pink-600 to-purple-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='white' fillOpacity='0.1'%3E%3Cpath d='M30 30c0-16.569-13-431-30-30-30v30h30z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Protect the Vulnerable</h2>
            <p className="text-xl mb-10 text-pink-100 leading-relaxed">
              Everyone deserves to live free from violence and fear. Your support helps us create safer communities and
              protect those who need it most, building a foundation for lasting peace and security.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-pink-600 hover:bg-pink-50 px-8 py-4 rounded-full text-lg font-semibold shadow-lg">
                  Donate Now
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-pink-600 px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm"
                >
                  Learn More
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
