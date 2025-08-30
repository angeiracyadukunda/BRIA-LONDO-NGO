"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { staggerContainer, textVariant } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import Footer from "@/components/footer"
import { Apple, Users, Sprout, GraduationCap, TrendingUp, ArrowRight, Wheat } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  EnhancedServiceCard,
  EnhancedProgramCard,
  EnhancedImpactCounter,
  EnhancedProgramHero,
  EnhancedTestimonial,
} from "@/components/program-components"

export default function FoodSafetyPage() {
  const color = "#FF6B35" // Orange theme for food safety

  const services = [
    {
      title: "Emergency Food Distribution",
      description: "Rapid deployment of food aid to conflict-affected and displaced populations",
      icon: <Apple className="w-6 h-6" />,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      stats: "5,000+ kits distributed",
      category: "Emergency Response",
    },
    {
      title: "Agricultural Support",
      description: "Providing seeds, tools, and training to help communities grow their own food",
      icon: <Sprout className="w-6 h-6" />,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      stats: "800+ farmers supported",
      category: "Sustainable Development",
    },
    {
      title: "Nutrition Programs",
      description: "Screening and treatment for malnutrition, especially among children and pregnant women",
      icon: <TrendingUp className="w-6 h-6" />,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      stats: "1,200+ screenings",
      category: "Health & Nutrition",
    },
    {
      title: "School Feeding",
      description: "Providing nutritious meals to encourage school attendance and support child development",
      icon: <GraduationCap className="w-6 h-6" />,
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      stats: "500+ children fed daily",
      category: "Education Support",
    },
  ]

  const programs = [
    {
      title: "Emergency Food Response",
      location: "Vakaga Province",
      beneficiaries: "1,500+ families",
      status: "Completed",
      date: "2023",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description:
        "Rapid food distribution to families displaced by conflict, providing essential nutrition during crisis situations and ensuring food security for vulnerable populations.",
    },
    {
      title: "Agricultural Recovery Project",
      location: "Ouaka Region",
      beneficiaries: "800+ farmers",
      status: "Ongoing",
      date: "2024",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description:
        "Supporting farmers with seeds, tools, and training to restore agricultural production and food security, building long-term resilience in rural communities.",
    },
    {
      title: "School Feeding Program",
      location: "Fadama District",
      beneficiaries: "500+ children",
      status: "Ongoing",
      date: "2024",
      image: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png",
      description:
        "Daily nutritious meals for school children to improve attendance and support healthy development, breaking the cycle of hunger and poverty.",
    },
  ]

  const impact = [
    { number: "5,000+", label: "Food Kits Distributed", icon: <Apple className="w-8 h-8" /> },
    { number: "3,000+", label: "People Fed", icon: <Users className="w-8 h-8" /> },
    { number: "800+", label: "Farmers Supported", icon: <Sprout className="w-8 h-8" /> },
    { number: "500+", label: "Children in School Feeding", icon: <GraduationCap className="w-8 h-8" /> },
  ]

  return (
    <div className="min-h-screen bg-white">
      <PageHeader
        title="Food Safety & Security"
        subtitle="Ensuring nutrition and food security for vulnerable communities"
      />

      {/* Enhanced Hero Section */}
      <EnhancedProgramHero
        title="Food Safety & Security"
        subtitle="Nutrition for Life and Growth"
        description={[
          "Food insecurity remains a critical challenge in the Central African Republic, where conflict, climate change, and economic instability have disrupted food systems and left millions struggling to meet their basic nutritional needs.",
          "Our food safety and security programs address both immediate hunger and long-term food system resilience, ensuring that communities have access to safe, nutritious food while building capacity for sustainable food production.",
        ]}
        image="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-OnivfAzpt3gLr3NX1pvoHlJXHVoQxx.png"
        icon={<Apple className="w-8 h-8" />}
        color={color}
        buttonText="Support Food Security"
        decorativeIcon={<Wheat className="w-8 h-8" />}
        decorativeText={["Nourishment", "& Growth"]}
      />

      {/* Enhanced Impact Numbers */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Food Security Impact</h2>
            <div className="w-24 h-1 mx-auto mb-6" style={{ backgroundColor: color }}></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Our food programs have reached thousands of people, providing essential nutrition and building food
              resilience across communities.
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
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Food Programs</h2>
            <div className="w-24 h-1 mx-auto mb-6" style={{ backgroundColor: color }}></div>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Comprehensive food security interventions addressing immediate needs and long-term sustainability.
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
      <section className="py-20 bg-gradient-to-br from-orange-50 to-orange-100">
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
              Our ongoing food security projects across the Central African Republic.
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
        quote="The agricultural support program changed our lives. We now have enough food for our family and can sell surplus at the market. Our children are healthier and can focus on their studies."
        author="Community Farmer"
        role="Agricultural Recovery Project"
        icon={<Sprout className="w-8 h-8" />}
        color={color}
      />

      {/* Enhanced Call to Action */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: color }}>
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Fight Hunger Together</h2>
            <p className="text-xl mb-10 text-orange-100 leading-relaxed">
              No one should go hungry. Your support helps us provide emergency food aid and build sustainable food
              systems for communities in need.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-orange-600 hover:bg-orange-50 px-8 py-4 rounded-full text-lg font-semibold">
                  Donate Now
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-full text-lg font-semibold"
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
