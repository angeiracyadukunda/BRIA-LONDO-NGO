"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, FileText, AlertTriangle, Download, Eye, Share2, BookOpen } from "lucide-react"

// Enhanced News Card Component
interface NewsCardProps {
  article: {
    id: number
    title: string
    date: string
    category: string
    image: string
    excerpt: string
    readTime?: string
  }
  index: number
}

export function EnhancedNewsCard({ article, index }: NewsCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial="rest"
      whileHover="hover"
      animate="rest"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group h-full"
    >
      <Card className="h-full border-0 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden">
        <motion.div
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.05 },
          }}
          className="relative h-56 overflow-hidden"
        >
          <Image
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500"
          />

          {/* Category Badge */}
          <motion.div
            variants={{
              rest: { y: -10, opacity: 0.9 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute top-4 right-4"
          >
            <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white shadow-lg">{article.category}</Badge>
          </motion.div>

          {/* Overlay */}
          <motion.div
            variants={{
              rest: { opacity: 0 },
              hover: { opacity: 1 },
            }}
            className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
          />

          {/* Hover Actions */}
          <motion.div
            variants={{
              rest: { y: 20, opacity: 0 },
              hover: { y: 0, opacity: 1 },
            }}
            className="absolute bottom-4 left-4 right-4 flex gap-2"
          >
            <Button size="sm" className="bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm">
              <Eye className="w-4 h-4 mr-1" />
              Read
            </Button>
            <Button size="sm" className="bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm">
              <Share2 className="w-4 h-4" />
            </Button>
          </motion.div>
        </motion.div>

        <CardContent className="p-6">
          <motion.div
            variants={{
              rest: { y: 0 },
              hover: { y: -5 },
            }}
          >
            <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              {article.readTime && (
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{article.readTime}</span>
                </div>
              )}
            </div>

            <h3 className="text-xl font-bold mb-3 text-gray-800 line-clamp-2 group-hover:text-[#00A94F] transition-colors">
              {article.title}
            </h3>

            <p className="text-gray-600 mb-4 line-clamp-3">{article.excerpt}</p>

            <motion.div
              variants={{
                rest: { opacity: 0.7 },
                hover: { opacity: 1 },
              }}
            >
              <Link
                href={`/bulletins/news/${article.id}`}
                className="inline-flex items-center text-[#00A94F] font-medium hover:text-[#009944] transition-colors"
              >
                Read More
                <motion.span animate={{ x: isHovered ? 5 : 0 }} className="ml-1">
                  →
                </motion.span>
              </Link>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Report Card Component
interface ReportCardProps {
  report: {
    title: string
    date: string
    fileSize: string
    thumbnail: string
    description?: string
    downloads?: number
  }
  index: number
}

export function EnhancedReportCard({ report, index }: ReportCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group"
    >
      <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <motion.div whileHover={{ scale: 1.1, rotate: 5 }} className="flex-shrink-0 relative">
              <div className="w-20 h-24 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center shadow-lg">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#00A94F] rounded-full flex items-center justify-center">
                <span className="text-xs text-white font-bold">PDF</span>
              </div>
            </motion.div>

            <div className="flex-1">
              <motion.h3
                className="text-lg font-bold mb-2 text-gray-800 group-hover:text-[#00A94F] transition-colors"
                whileHover={{ x: 5 }}
              >
                {report.title}
              </motion.h3>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{report.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  <span>{report.fileSize}</span>
                </div>
              </div>

              {report.description && <p className="text-gray-600 mb-4 text-sm">{report.description}</p>}

              {report.downloads && (
                <div className="text-xs text-gray-500 mb-4">Downloaded {report.downloads} times</div>
              )}

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-[#00A94F] hover:bg-[#009944] text-white flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download Report
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Enhanced Emergency Alert Component
interface EmergencyAlertProps {
  alert: {
    title: string
    date: string
    severity: "High" | "Moderate" | "Low"
    description: string
    location?: string
    status?: string
  }
  index: number
}

export function EnhancedEmergencyAlert({ alert, index }: EmergencyAlertProps) {
  const severityColors = {
    High: { bg: "bg-red-50", border: "border-red-500", text: "text-red-600", badge: "bg-red-500" },
    Moderate: { bg: "bg-yellow-50", border: "border-yellow-500", text: "text-yellow-600", badge: "bg-yellow-500" },
    Low: { bg: "bg-blue-50", border: "border-blue-500", text: "text-blue-600", badge: "bg-blue-500" },
  }

  const colors = severityColors[alert.severity]

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.01, x: 5 }}
      className="group"
    >
      <Card
        className={`border-l-4 ${colors.border} ${colors.bg} shadow-lg hover:shadow-xl transition-all duration-300`}
      >
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <motion.div
              animate={{
                scale: alert.severity === "High" ? [1, 1.1, 1] : 1,
                rotate: alert.severity === "High" ? [0, 5, -5, 0] : 0,
              }}
              transition={{
                duration: alert.severity === "High" ? 2 : 0,
                repeat: alert.severity === "High" ? Number.POSITIVE_INFINITY : 0,
              }}
              className={`w-12 h-12 ${colors.bg} rounded-full flex items-center justify-center border-2 ${colors.border}`}
            >
              <AlertTriangle className={`w-6 h-6 ${colors.text}`} />
            </motion.div>

            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <motion.h3
                  className="text-lg font-bold text-gray-800 group-hover:text-[#00A94F] transition-colors"
                  whileHover={{ x: 5 }}
                >
                  {alert.title}
                </motion.h3>
                <Badge className={`${colors.badge} text-white text-xs`}>{alert.severity}</Badge>
                {alert.status && (
                  <Badge variant="outline" className="text-xs">
                    {alert.status}
                  </Badge>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{alert.date}</span>
                </div>
                {alert.location && (
                  <div className="flex items-center gap-1">
                    <span>📍 {alert.location}</span>
                  </div>
                )}
              </div>

              <p className="text-gray-600 mb-4">{alert.description}</p>

              <Link
                href="#"
                className={`inline-flex items-center ${colors.text} font-medium hover:underline transition-colors`}
              >
                Read Full Alert
                <motion.span whileHover={{ x: 3 }} className="ml-1">
                  →
                </motion.span>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

// Newsletter Subscription Component
export function NewsletterSubscription() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubscribed(true)
    setTimeout(() => setIsSubscribed(false), 3000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-center text-white max-w-2xl mx-auto"
    >
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        className="mb-6"
      >
        <BookOpen className="w-16 h-16 mx-auto mb-4 text-white/80" />
      </motion.div>

      <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Informed</h2>
      <p className="text-xl text-white/90 mb-8 leading-relaxed">
        Get the latest updates, field reports, and emergency alerts delivered directly to your inbox. Join our community
        of supporters and stay connected with our humanitarian mission.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <motion.input
          whileFocus={{ scale: 1.02 }}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white text-lg"
          required
        />
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            type="submit"
            className="bg-white text-[#00A94F] hover:bg-gray-100 px-8 py-4 rounded-full font-semibold text-lg shadow-lg"
            disabled={isSubscribed}
          >
            {isSubscribed ? "Subscribed!" : "Subscribe"}
          </Button>
        </motion.div>
      </form>

      <div className="mt-6 flex items-center justify-center gap-6 text-sm text-white/70">
        <span>📧 Weekly updates</span>
        <span>🚨 Emergency alerts</span>
        <span>📊 Impact reports</span>
      </div>
    </motion.div>
  )
}
