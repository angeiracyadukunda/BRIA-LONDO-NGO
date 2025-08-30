"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { fadeIn, staggerContainer, textVariant } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import {
  EnhancedNewsCard,
  EnhancedReportCard,
  EnhancedEmergencyAlert,
  NewsletterSubscription,
} from "@/components/bulletin-components"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, FileText, AlertTriangle, Filter } from "lucide-react"
import { useRef, useState } from "react"

export default function BulletinsPage() {
  const { scrollY } = useScroll()
  const bulletinsRef = useRef(null)
  const [selectedCategory, setSelectedCategory] = useState("All")

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  const newsArticles = [
    {
      id: 1,
      title: "Bria Londo Distributes 500 Hygiene Kits in Fadama",
      date: "June 5, 2024",
      category: "Project Update",
      image: "/placeholder.svg?height=300&width=500&text=Hygiene+Kits",
      excerpt:
        "Our team successfully distributed essential hygiene supplies to families affected by recent flooding in the Fadama district, reaching over 2,000 individuals.",
      readTime: "3 min read",
    },
    {
      id: 2,
      title: "New Mental Health Program Launches in Birao",
      date: "May 22, 2024",
      category: "Program Launch",
      image: "/placeholder.svg?height=300&width=500&text=Mental+Health",
      excerpt:
        "A comprehensive initiative providing psychological support and counseling services has begun operations, serving communities affected by conflict trauma.",
      readTime: "5 min read",
    },
    {
      id: 3,
      title: "Strategic Partnership with International NGO Announced",
      date: "May 10, 2024",
      category: "Partnership",
      image: "/placeholder.svg?height=300&width=500&text=Partnership",
      excerpt:
        "Bria Londo has formed a strategic alliance to expand food security programs and enhance emergency response capabilities across the region.",
      readTime: "4 min read",
    },
    {
      id: 4,
      title: "Education Support Reaches 300 Children",
      date: "April 28, 2024",
      category: "Education",
      image: "/placeholder.svg?height=300&width=500&text=Education",
      excerpt:
        "Our education initiative has provided school supplies, uniforms, and learning materials to children in conflict-affected areas, improving attendance by 60%.",
      readTime: "3 min read",
    },
    {
      id: 5,
      title: "Clean Water Project Completed in Rural Community",
      date: "April 15, 2024",
      category: "WASH",
      image: "/placeholder.svg?height=300&width=500&text=Clean+Water",
      excerpt:
        "A new water well now provides clean drinking water to over 200 families who previously walked miles for water access, reducing waterborne diseases by 80%.",
      readTime: "4 min read",
    },
    {
      id: 6,
      title: "Protection Training for Community Leaders",
      date: "April 3, 2024",
      category: "Protection",
      image: "/placeholder.svg?height=300&width=500&text=Protection",
      excerpt:
        "Twenty community leaders participated in comprehensive training on child protection and gender-based violence prevention, strengthening local response systems.",
      readTime: "6 min read",
    },
  ]

  const fieldReports = [
    {
      title: "Q1 2024 Field Operations Report",
      date: "April 2024",
      fileSize: "2.4 MB",
      thumbnail: "/placeholder.svg?height=100&width=80&text=PDF",
      description:
        "Comprehensive overview of field activities, beneficiary data, and program outcomes for the first quarter.",
      downloads: 1247,
    },
    {
      title: "Birao Emergency Response Assessment",
      date: "March 2024",
      fileSize: "1.8 MB",
      thumbnail: "/placeholder.svg?height=100&width=80&text=PDF",
      description: "Detailed assessment of emergency needs and response strategies in the Birao region.",
      downloads: 892,
    },
    {
      title: "Annual Impact Report 2023",
      date: "February 2024",
      fileSize: "3.5 MB",
      thumbnail: "/placeholder.svg?height=100&width=80&text=PDF",
      description: "Complete analysis of our humanitarian impact, achievements, and lessons learned throughout 2023.",
      downloads: 2156,
    },
  ]

  const emergencyAlerts = [
    {
      title: "Flooding in Eastern Regions",
      date: "June 2, 2024",
      severity: "Moderate" as const,
      location: "Eastern CAR",
      status: "Active Response",
      description:
        "Seasonal rains have caused significant flooding in eastern regions, affecting over 5,000 people. Our emergency response teams are mobilizing to provide immediate assistance including shelter, clean water, and medical support.",
    },
    {
      title: "Security Situation Update",
      date: "May 15, 2024",
      severity: "High" as const,
      location: "Northern Regions",
      status: "Monitoring",
      description:
        "Increased tensions in northern areas have led to population displacement of approximately 3,000 individuals. Emergency response teams are being deployed with protection and humanitarian assistance.",
    },
  ]

  const categories = ["All", "Project Update", "Program Launch", "Partnership", "Education", "WASH", "Protection"]

  const filteredArticles =
    selectedCategory === "All" ? newsArticles : newsArticles.filter((article) => article.category === selectedCategory)

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="News & Bulletins"
        subtitle="Stay updated with our latest news, field reports, emergency alerts, and humanitarian impact stories from across Central Africa"
      />

      {/* Enhanced News Articles */}
      <section ref={bulletinsRef} className="py-20 bg-white relative overflow-hidden">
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
              <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white px-4 py-2">📰 Latest News</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Recent Updates</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Follow our humanitarian work through detailed project updates, program launches, and community impact
              stories
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <Filter className="w-5 h-5 text-gray-600" />
              <span className="text-gray-600 font-medium">Filter by category:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-[#00A94F] text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredArticles.map((article, index) => (
              <motion.div key={article.id} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedNewsCard article={article} index={index} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Button className="bg-[#00A94F] hover:bg-[#009944] text-white px-8 py-4 text-lg rounded-full shadow-lg">
              View All News Articles
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Field Reports */}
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
              <div className="w-12 h-12 bg-gradient-to-br from-[#F2994A] to-[#F2C94C] rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-[#F2994A] hover:bg-[#F2C94C] text-white px-4 py-2">📊 Field Reports</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Documentation & Reports</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Access detailed reports from our field operations, impact assessments, and comprehensive program
              evaluations
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {fieldReports.map((report, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedReportCard report={report} index={index} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <Button className="bg-[#F2994A] hover:bg-[#F2C94C] text-white px-8 py-4 text-lg rounded-full shadow-lg">
              Browse All Reports
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Emergency Alerts */}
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
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <Badge className="bg-red-500 hover:bg-red-600 text-white px-4 py-2">🚨 Emergency Alerts</Badge>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Critical Updates</h2>
            <p className="text-xl text-gray-600 max-w-3xl">
              Stay informed about ongoing emergencies, security situations, and our rapid response efforts across the
              region
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6 max-w-4xl mx-auto"
          >
            {emergencyAlerts.map((alert, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedEmergencyAlert alert={alert} index={index} />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 text-center"
          >
            <div className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Emergency Response Protocol</h3>
              <p className="text-gray-600 mb-6">
                Our emergency response team operates 24/7 to monitor situations and deploy rapid assistance when needed.
                For urgent matters, contact our emergency hotline.
              </p>
              <Button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full">
                Emergency Contact: (+236) 70 00 00 00
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-br from-[#00A94F] to-[#009944] relative overflow-hidden">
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
          <NewsletterSubscription />
        </div>
      </section>
    </div>
  )
}
