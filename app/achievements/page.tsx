"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { fadeIn, staggerContainer, textVariant } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import {
  EnhancedImpactCounter,
  EnhancedTimelineItem,
  EnhancedSuccessStory,
  EnhancedPartnerCard,
  EnhancedAwardCard,
} from "@/components/achievement-components"
import { Users, Droplet, Apple, Book, Target, TrendingUp, Award, Handshake } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useRef } from "react"

export default function AchievementsPage() {
  const { scrollY } = useScroll()
  const achievementsRef = useRef(null)

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  const impactNumbers = [
    {
      icon: <Users className="w-10 h-10 text-white" />,
      number: "12000+",
      label: "Beneficiaries Reached",
      description: "Individuals and families directly served through our comprehensive humanitarian programs",
      color: "#00A94F",
    },
    {
      icon: <Droplet className="w-10 h-10 text-white" />,
      number: "40+",
      label: "Clean Water Sources",
      description: "Wells, boreholes, and water systems constructed to provide sustainable access to clean water",
      color: "#2196F3",
    },
    {
      icon: <Apple className="w-10 h-10 text-white" />,
      number: "5000+",
      label: "Humanitarian Kits",
      description: "Emergency relief packages distributed including food, hygiene supplies, and essential items",
      color: "#FF9800",
    },
    {
      icon: <Book className="w-10 h-10 text-white" />,
      number: "800+",
      label: "Counseling Sessions",
      description: "Mental health and psychosocial support sessions provided to trauma-affected individuals",
      color: "#9C27B0",
    },
  ]

  const timeline = [
    {
      year: 2014,
      event: "Founded in Bria",
      description: "Established headquarters in Fadama District",
      details: "Started with a small team of 5 dedicated humanitarian workers",
      image: "/placeholder.svg?height=200&width=300&text=Foundation",
    },
    {
      year: 2016,
      event: "Expanded to Ouaka",
      description: "Extended operations to reach more communities",
      details: "Opened our first satellite office and expanded our reach to 3 additional regions",
      image: "/placeholder.svg?height=200&width=300&text=Expansion",
    },
    {
      year: 2018,
      event: "Partnership with Invisible Children",
      description: "Strengthened child protection programs",
      details: "Launched comprehensive child protection initiatives serving over 1,000 children",
      image: "/placeholder.svg?height=200&width=300&text=Partnership",
    },
    {
      year: 2021,
      event: "Emergency response in Vakaga",
      description: "Rapid deployment to assist displaced populations",
      details: "Provided emergency assistance to 2,500 displaced individuals within 48 hours",
      image: "/placeholder.svg?height=200&width=300&text=Emergency",
    },
    {
      year: 2023,
      event: "Mental Health Program Launch",
      description: "Comprehensive trauma recovery services initiated",
      details: "Trained 15 local counselors and established 3 mental health centers",
      image: "/placeholder.svg?height=200&width=300&text=Mental+Health",
    },
  ]

  const successStories = [
    {
      title: "Clean Water Initiative",
      location: "Birao Community",
      image: "/placeholder.svg?height=300&width=400&text=Success+Story+1",
      quote:
        "The new well has transformed our daily lives. Children no longer miss school to fetch water, and waterborne illnesses have decreased by 85%. Our community is healthier and more productive.",
      author: "Marie Konate, Community Leader",
      impact: "200 families now have access to clean water within 5 minutes of their homes",
      category: "WASH",
    },
    {
      title: "Mental Health Support",
      location: "Fadama District",
      image: "/placeholder.svg?height=300&width=400&text=Success+Story+2",
      quote:
        "The counseling sessions helped me process my trauma and rebuild my life. I now help others in my community who have experienced similar hardships. I've found purpose in my pain.",
      author: "Jean Baptiste, Program Participant",
      impact: "Now serves as a peer counselor helping 20+ community members monthly",
      category: "Mental Health",
    },
    {
      title: "Education Program",
      location: "Ouaka Region",
      image: "/placeholder.svg?height=300&width=400&text=Success+Story+3",
      quote:
        "With the new classroom and learning materials, our children are excited about education again. Attendance has improved by 60% and test scores have doubled in just three months.",
      author: "Paul Ngbandi, School Director",
      impact: "150 children now have access to quality education and learning materials",
      category: "Education",
    },
  ]

  const partners = [
    {
      name: "OXFAM",
      logo: "/placeholder.svg?height=100&width=200&text=OXFAM",
      description: "International humanitarian organization focused on poverty alleviation",
      partnership_year: 2019,
      website: "https://oxfam.org",
    },
    {
      name: "Invisible Children",
      logo: "/placeholder.svg?height=100&width=200&text=Invisible+Children",
      description: "Child protection and education advocacy organization",
      partnership_year: 2018,
      website: "https://invisiblechildren.com",
    },
    {
      name: "Local Community Partners",
      logo: "/placeholder.svg?height=100&width=200&text=Local+Partners",
      description: "Network of local community organizations and traditional leaders",
      partnership_year: 2014,
    },
    {
      name: "UN Women CAR",
      logo: "/placeholder.svg?height=100&width=200&text=UN+Women",
      description: "Gender equality and women's empowerment initiatives",
      partnership_year: 2020,
      website: "https://unwomen.org",
    },
  ]

  const awards = [
    {
      title: "Humanitarian Excellence Award",
      year: 2023,
      organization: "Central African Humanitarian Forum",
      description: "Recognition for outstanding service in emergency response and community development",
      category: "Emergency Response",
    },
    {
      title: "Community Impact Recognition",
      year: 2022,
      organization: "Regional NGO Alliance",
      description: "Acknowledged for innovative approaches to sustainable development and local capacity building",
      category: "Community Development",
    },
    {
      title: "Mental Health Innovation Award",
      year: 2021,
      organization: "African Mental Health Association",
      description: "Honored for pioneering trauma-informed care approaches in conflict-affected communities",
      category: "Mental Health",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="Our Achievements"
        subtitle="Celebrating milestones, measuring impact, and sharing success stories from our decade of humanitarian service in Central Africa"
      />

      {/* Enhanced Impact Numbers */}
      <section ref={achievementsRef} className="py-20 bg-white relative overflow-hidden">
        {/* Background Elements */}
        <motion.div
          style={{ y: y1 }}
          className="absolute top-20 right-10 w-32 h-32 bg-[#00A94F]/5 rounded-full blur-3xl"
        />
        <motion.div
          style={{ y: y2 }}
          className="absolute bottom-20 left-10 w-40 h-40 bg-[#F2C94C]/5 rounded-full blur-3xl"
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
              <div className="w-12 h-12 bg-gradient-to-br from-[#00A94F] to-[#009944] rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white px-4 py-2">📊 Impact Metrics</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Since our founding in 2014, we've made measurable progress in improving lives across the Central African
              Republic through targeted humanitarian interventions
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {impactNumbers.map((item, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedImpactCounter
                  icon={item.icon}
                  number={item.number}
                  label={item.label}
                  description={item.description}
                  color={item.color}
                  index={index}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Timeline */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%2300A94F' fillOpacity='0.1'%3E%3Cpath d='M40 40c0-22.091-17.909-40-40-40v40h40z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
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
              <div className="w-12 h-12 bg-gradient-to-br from-[#9C27B0] to-[#673AB7] rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-[#9C27B0] hover:bg-[#673AB7] text-white px-4 py-2">🗓️ Our Journey</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Milestones & Growth</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Key moments in Bria Londo's evolution from a local initiative to a recognized humanitarian organization
              serving communities across Central Africa
            </p>
          </motion.div>

          <div className="relative max-w-6xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#00A94F] to-[#009944]" />

            {/* Timeline Items */}
            {timeline.map((item, index) => (
              <EnhancedTimelineItem
                key={index}
                year={item.year}
                event={item.event}
                description={item.description}
                details={item.details}
                image={item.image}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Success Stories */}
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
              <div className="w-12 h-12 bg-gradient-to-br from-[#FF9800] to-[#F57C00] rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-[#FF9800] hover:bg-[#F57C00] text-white px-4 py-2">💫 Success Stories</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Voices of Transformation</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Real stories of hope, resilience, and positive change from the communities we serve across Central Africa
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {successStories.map((story, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedSuccessStory story={story} index={index} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <Button className="bg-[#FF9800] hover:bg-[#F57C00] text-white px-8 py-4 text-lg rounded-full shadow-lg">
              Read More Success Stories
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Partners */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#2196F3] to-[#1976D2] rounded-full flex items-center justify-center">
                <Handshake className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-[#2196F3] hover:bg-[#1976D2] text-white px-4 py-2">🤝 Partnerships</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Strategic Collaborations</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Working together with international organizations, local partners, and community leaders to maximize our
              humanitarian impact and reach
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {partners.map((partner, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedPartnerCard partner={partner} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Awards */}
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
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-yellow-400 hover:bg-orange-500 text-gray-800 px-4 py-2">🏆 Recognition</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Awards & Recognition</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              External validation of our commitment to humanitarian excellence, innovation, and community-centered
              approaches to development
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {awards.map((award, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedAwardCard award={award} index={index} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-br from-[#00A94F] to-[#009944] text-white relative overflow-hidden">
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Be Part of Our Next Chapter</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Our achievements are just the beginning. Join us as we continue to expand our impact, reach more
              communities, and build a more resilient Central Africa together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-white text-[#00A94F] px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl">
                  Support Our Mission
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  className="bg-white/20 text-white border-2 border-white px-8 py-4 rounded-full font-semibold text-lg backdrop-blur-sm hover:bg-white/30"
                >
                  View Our Impact Report
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
