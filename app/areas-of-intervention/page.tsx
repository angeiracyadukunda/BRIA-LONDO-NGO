"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { fadeIn, textVariant } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { Droplets, Brain, Apple, Shield, GraduationCap, ArrowRight, Target } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EnhancedAreasNavigation, EnhancedActivityList } from "@/components/program-components"

export default function AreasOfInterventionPage() {
  const areas = [
    {
      id: "wash",
      title: "WASH",
      subtitle: "Water, Sanitation & Hygiene",
      icon: <Droplets className="w-10 h-10" />,
      color: "#3B82F6", // Blue
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description: "Access to safe water and sanitation is essential for health and wellbeing in all communities.",
      activities: [
        "Construct and rehabilitate boreholes and wells in remote communities",
        "Distribute hygiene kits (soap, buckets, menstrual hygiene products)",
        "Provide handwashing facilities in schools and public centers",
        "Run public awareness campaigns on hygiene and disease prevention",
      ],
    },
    {
      id: "mental-health",
      title: "Mental Health",
      subtitle: "Psychological Support & Counseling",
      icon: <Brain className="w-10 h-10" />,
      color: "#8B5CF6", // Purple
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description: "Mental health is often neglected in humanitarian crises but is crucial for recovery and healing.",
      activities: [
        "Offer community-based psychosocial support to trauma victims",
        "Train staff in psychological first aid and crisis intervention",
        "Provide one-on-one counseling for survivors of violence",
        "Create safe spaces for children and women to heal and rebuild confidence",
      ],
    },
    {
      id: "food-safety",
      title: "Food Safety",
      subtitle: "Nutrition & Food Security",
      icon: <Apple className="w-10 h-10" />,
      color: "#FF6B35", // Orange
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description: "Food insecurity remains critical in CAR, affecting thousands of families across the country.",
      activities: [
        "Emergency food distributions in conflict zones and displaced communities",
        "Agricultural support projects (tools, seeds, training)",
        "Nutrition screenings and interventions for children and pregnant women",
        "School feeding programs to encourage attendance and support healthy development",
      ],
    },
    {
      id: "protection",
      title: "Protection",
      subtitle: "Safety & Human Rights",
      icon: <Shield className="w-10 h-10" />,
      color: "#EC4899", // Pink
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description:
        "Protecting the rights and dignity of vulnerable populations is central to our humanitarian mission.",
      activities: [
        "Gender-based violence (GBV) prevention and survivor support",
        "Child protection programs and safe spaces for vulnerable children",
        "Legal aid and referral pathways for abuse victims",
        "Advocacy and education on human rights and civil protection",
      ],
    },
    {
      id: "education",
      title: "Education",
      subtitle: "Learning & Development",
      icon: <GraduationCap className="w-10 h-10" />,
      color: "#10B981", // Green
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description: "Education is a powerful tool for stability and growth in communities affected by conflict.",
      activities: [
        "Provide school supplies and uniforms to children in need",
        "Rebuild or refurbish classrooms damaged by conflict",
        "Support teacher training in emergency education contexts",
        "Engage communities to promote the right to education for all children",
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Areas of Intervention"
        subtitle="Discover the core sectors where Bria Londo provides humanitarian assistance"
      />

      {/* Enhanced Overview */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16 max-w-4xl mx-auto"
          >
            <div className="inline-flex items-center gap-3 mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8 }}
                className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-lg"
              >
                <Target className="w-8 h-8 text-white" />
              </motion.div>
              <div>
                <h2 className="text-4xl font-bold text-gray-800">Our Holistic Approach</h2>
                <p className="text-green-600 font-medium text-lg">Comprehensive Humanitarian Solutions</p>
              </div>
            </div>
            <p className="text-gray-600 text-lg leading-relaxed">
              Bria Londo takes a holistic approach to humanitarian aid, addressing both immediate needs and long-term
              development. Our interventions focus on five key areas that are essential for community resilience,
              wellbeing, and sustainable recovery from crisis.
            </p>
          </motion.div>

          <EnhancedAreasNavigation areas={areas} />
        </div>
      </section>

      {/* Enhanced Individual Areas */}
      {areas.map((area, index) => (
        <section
          key={index}
          id={area.id}
          className={`py-20 ${index % 2 === 0 ? "bg-white" : "bg-gradient-to-br from-gray-50 to-gray-100"}`}
        >
          <div className="container mx-auto px-4">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
              <motion.div
                variants={fadeIn(index % 2 === 0 ? "right" : "left", 0.2)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className={index % 2 === 1 ? "lg:order-2" : ""}
              >
                <div className="inline-flex items-center gap-4 mb-6">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                    style={{ background: `linear-gradient(135deg, ${area.color}, ${area.color}dd)` }}
                  >
                    <div className="text-white">{area.icon}</div>
                  </motion.div>
                  <div>
                    <h2 className="text-4xl font-bold text-gray-800">{area.title}</h2>
                    <p className="text-xl font-medium" style={{ color: area.color }}>
                      {area.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 mb-8 text-lg leading-relaxed">{area.description}</p>

                <h3 className="text-2xl font-bold mb-6 text-gray-800">Our Key Activities:</h3>
                <EnhancedActivityList activities={area.activities} color={area.color} />

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    className="text-white px-8 py-4 rounded-full text-lg shadow-lg hover:shadow-xl transition-shadow"
                    style={{ backgroundColor: area.color }}
                  >
                    Learn More About {area.title}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </motion.div>

              <motion.div
                variants={fadeIn(index % 2 === 0 ? "left" : "right", 0.4)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className={`relative ${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={area.image || "/placeholder.svg"}
                    alt={area.title}
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                </motion.div>

                {/* Floating Decorative Element */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: 0.6, type: "spring" }}
                  viewport={{ once: true }}
                  className="absolute -bottom-6 -right-6 text-white p-6 rounded-2xl shadow-lg"
                  style={{ backgroundColor: area.color }}
                >
                  <div className="text-2xl mb-2">{area.icon}</div>
                  <p className="font-bold text-lg">{area.title}</p>
                  <p className="opacity-80">Programs</p>
                </motion.div>

                {/* Additional Floating Elements */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                  className="absolute -top-6 -left-6 w-16 h-16 rounded-full shadow-lg flex items-center justify-center"
                  style={{ backgroundColor: `${area.color}20` }}
                >
                  <div style={{ color: area.color }}>{area.icon}</div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>
      ))}

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-800 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png"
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Support Our Comprehensive Work</h2>
            <p className="text-xl mb-10 text-green-100 leading-relaxed">
              Your contribution can help us continue providing essential services across all intervention areas to
              vulnerable communities throughout the Central African Republic.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 rounded-full text-lg font-semibold">
                  Donate Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 rounded-full text-lg font-semibold"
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
