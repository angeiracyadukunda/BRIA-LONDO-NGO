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
import { Brain, Heart, Users, Shield, Sparkles, Smile } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

export default function MentalHealthPage() {
  const { scrollY } = useScroll()
  const mentalHealthRef = useRef(null)

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  const services = [
    {
      title: "Individual Counseling",
      description: "One-on-one therapy sessions for trauma survivors and those experiencing mental health challenges",
      icon: <Brain className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Individual+Counseling",
      stats: "800+ sessions",
      category: "Therapy",
    },
    {
      title: "Group Therapy",
      description: "Community-based support groups for shared healing and peer support",
      icon: <Users className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Group+Therapy",
      stats: "50+ groups",
      category: "Community Support",
    },
    {
      title: "Psychological First Aid",
      description: "Emergency mental health support for crisis situations and acute trauma",
      icon: <Shield className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=First+Aid",
      stats: "200+ interventions",
      category: "Emergency Response",
    },
    {
      title: "Safe Spaces",
      description: "Creating secure environments for children and women to heal and rebuild confidence",
      icon: <Heart className="w-6 h-6" />,
      image: "/placeholder.svg?height=300&width=400&text=Safe+Spaces",
      stats: "10+ spaces created",
      category: "Safe Environments",
    },
  ]

  const programs = [
    {
      title: "Trauma Recovery Program",
      location: "Birao & Fadama",
      participants: "150+ individuals",
      status: "Ongoing",
      date: "2024",
      image: "/placeholder.svg?height=300&width=400&text=Trauma+Recovery",
      description:
        "Comprehensive trauma recovery program for survivors of conflict and violence, including individual and group therapy sessions, family counseling, and community healing activities designed to restore hope and resilience.",
    },
    {
      title: "Community Mental Health Training",
      location: "Multiple Communities",
      participants: "50+ community leaders",
      status: "Completed",
      date: "2023",
      image: "/placeholder.svg?height=300&width=400&text=Mental+Health+Training",
      description:
        "Training program for community leaders and volunteers in psychological first aid and basic mental health support, building local capacity to identify and respond to mental health needs in their communities.",
    },
    {
      title: "Children's Safe Space Initiative",
      location: "Fadama District",
      participants: "200+ children",
      status: "Ongoing",
      date: "2024",
      image: "/placeholder.svg?height=300&width=400&text=Children+Safe+Space",
      description:
        "Creating safe spaces for children affected by conflict to play, learn, and receive psychosocial support through structured activities, art therapy, and peer interaction in a protective environment.",
    },
  ]

  const impact = [
    { number: "800+", label: "Counseling Sessions", icon: <Brain className="w-8 h-8" /> },
    { number: "300+", label: "People Supported", icon: <Users className="w-8 h-8" /> },
    { number: "10", label: "Safe Spaces Created", icon: <Heart className="w-8 h-8" /> },
    { number: "50+", label: "Trained Volunteers", icon: <Shield className="w-8 h-8" /> },
  ]

  const mentalHealthColor = "#9C27B0"

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="Mental Health Programs"
        subtitle="Providing psychological support and trauma recovery services for healing, resilience, and hope in Central Africa"
      />

      {/* Enhanced Hero Section */}
      <EnhancedProgramHero
        title="Mental Health Support"
        subtitle="Healing Minds, Building Resilience"
        description={[
          "Mental health is often overlooked in humanitarian crises, yet it's crucial for recovery and rebuilding lives. In the Central African Republic, years of conflict have left deep psychological scars on individuals and communities.",
          "Our mental health programs provide culturally sensitive, trauma-informed care that helps people heal, build resilience, and reclaim their lives with dignity and hope for a brighter future.",
        ]}
        image="/placeholder.svg?height=500&width=600&text=Mental+Health+Support"
        icon={<Brain className="w-8 h-8" />}
        color={mentalHealthColor}
        buttonText="Support Mental Health Programs"
        decorativeIcon={<Sparkles className="w-8 h-8" />}
        decorativeText={["Hope", "& Healing"]}
      />

      {/* Enhanced Impact Numbers */}
      <section ref={mentalHealthRef} className="py-20 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 right-10 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-10 w-40 h-40 bg-indigo-500/5 rounded-full blur-3xl"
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
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2">🧠 Mental Health Impact</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Healing Hearts & Minds</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Our mental health programs have reached hundreds of individuals, providing hope, healing, and the tools
              needed to rebuild lives and strengthen communities affected by trauma.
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
                <EnhancedImpactCounter impact={item} index={index} color={mentalHealthColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Services */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%239C27B0' fillOpacity='0.1'%3E%3Cpath d='M40 40c0-22.091-17.909-40-40-40v40h40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2">💜 Our Services</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Comprehensive Mental Health Care</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              We provide culturally sensitive mental health support tailored to the unique needs of our communities,
              combining traditional healing practices with modern therapeutic approaches.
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
                <EnhancedServiceCard service={service} index={index} color={mentalHealthColor} />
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
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-teal-500 hover:bg-teal-600 text-white px-4 py-2">🌱 Active Programs</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Current Mental Health Initiatives</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Our ongoing mental health initiatives across the Central African Republic, each designed to address
              specific psychological needs and build community resilience through healing and empowerment.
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
                <EnhancedProgramCard program={program} index={index} color={mentalHealthColor} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Testimonial */}
      <EnhancedTestimonial
        quote="The counseling sessions helped me process my trauma and rebuild my life. I now help others in my community who have experienced similar hardships. The support I received gave me hope when I had none, and now I can share that hope with others."
        author="Jean Baptiste"
        role="Program Participant & Peer Counselor"
        icon={<Smile className="w-8 h-8" />}
        color={mentalHealthColor}
      />

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-to-br from-purple-600 to-indigo-800 text-white relative overflow-hidden">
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Support Mental Health Recovery</h2>
            <p className="text-xl mb-10 text-purple-100 leading-relaxed">
              Mental health is essential for rebuilding lives and communities. Your support helps us provide crucial
              psychological services to those who need them most, creating pathways to healing and hope.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-purple-600 hover:bg-purple-50 px-8 py-4 rounded-full text-lg font-semibold shadow-lg">
                  Donate Now
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm"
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
