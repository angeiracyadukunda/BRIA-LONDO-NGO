"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { fadeIn, staggerContainer, textVariant, slideIn } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import {
  EnhancedContactCard,
  EnhancedContactForm,
  OfficeInfoCard,
  InteractiveMap,
} from "@/components/contact-components"
import { MapPin, Phone, Mail, Clock, Building, Calendar, Users, Heart, Globe } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRef } from "react"

export default function ContactsPage() {
  const { scrollY } = useScroll()
  const contactRef = useRef(null)

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="Contact Us"
        subtitle="Connect with our team for partnerships, volunteer opportunities, or to learn more about our humanitarian mission in Central Africa"
      />

      {/* Enhanced Contact Info Cards */}
      <section className="py-20 bg-white relative overflow-hidden">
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
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Multiple ways to reach our team and connect with our humanitarian mission
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            <motion.div variants={fadeIn("up", 0.1)}>
              <EnhancedContactCard
                icon={<Phone className="w-8 h-8 text-white" />}
                title="Call Us"
                subtitle="(+236) 70 00 00 00"
                description="Available during office hours for urgent inquiries, partnership discussions, and emergency coordination. Our team is ready to assist with your humanitarian needs."
                index={0}
                color="#00A94F"
              />
            </motion.div>

            <motion.div variants={fadeIn("up", 0.2)}>
              <EnhancedContactCard
                icon={<Mail className="w-8 h-8 text-white" />}
                title="Email Us"
                subtitle="info@brialondo.org"
                description="Send us detailed inquiries, partnership proposals, or volunteer applications. We respond to all emails within 24-48 hours during business days."
                index={1}
                color="#F2994A"
              />
            </motion.div>

            <motion.div variants={fadeIn("up", 0.3)}>
              <EnhancedContactCard
                icon={<MapPin className="w-8 h-8 text-white" />}
                title="Visit Us"
                subtitle="Fadama District, Birao"
                description="Our headquarters in the Central African Republic welcomes visitors by appointment. Experience firsthand our community-centered approach to humanitarian aid."
                index={2}
                color="#9B59B6"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Contact Form and Office Info */}
      <section ref={contactRef} className="py-20 bg-gradient-to-br from-gray-50 to-green-50 relative overflow-hidden">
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
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Enhanced Contact Form */}
            <motion.div
              variants={slideIn("right", "tween", 0.2, 1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <EnhancedContactForm />
            </motion.div>

            {/* Enhanced Office Info */}
            <motion.div
              variants={slideIn("left", "tween", 0.4, 1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="mb-8">
                <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white px-4 py-2 text-sm mb-4">
                  🏢 Office Information
                </Badge>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Our Locations</h2>
                <p className="text-lg text-gray-600 leading-relaxed">
                  Find us across Central Africa as we expand our humanitarian reach to serve more communities in need.
                </p>
              </div>

              <OfficeInfoCard
                icon={<Building className="w-6 h-6 text-white" />}
                title="Headquarters"
                content={["Fadama District, Birao", "Central African Republic", "Main Operations Center"]}
                color="#00A94F"
                index={0}
              />

              <OfficeInfoCard
                icon={<Clock className="w-6 h-6 text-white" />}
                title="Office Hours"
                content={[
                  "Monday - Saturday: 8:00 AM - 5:00 PM",
                  "Sunday: Emergency Response Only",
                  "CAT (Central Africa Time)",
                ]}
                color="#F2994A"
                index={1}
              />

              <OfficeInfoCard
                icon={<Calendar className="w-6 h-6 text-white" />}
                title="Planned Expansions"
                content={[
                  "Birao Office (In Development)",
                  "Bangui Coordination Office (2025)",
                  "Regional Outreach Centers",
                ]}
                color="#9B59B6"
                index={2}
              />

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-8"
              >
                <Card className="border-0 shadow-lg bg-gradient-to-br from-[#00A94F] to-[#009944] text-white">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Heart className="w-5 h-5" />
                      Response Time
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-2xl font-bold">24hrs</div>
                        <div className="text-white/80">Email Response</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold">Same Day</div>
                        <div className="text-white/80">Emergency Calls</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Find Our Location</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Located in the heart of Birao, our headquarters serves as the central hub for humanitarian operations
              across the Central African Republic
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <InteractiveMap />
          </div>

          {/* Location Details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto"
          >
            {[
              {
                icon: <MapPin className="w-6 h-6 text-[#00A94F]" />,
                title: "Strategic Location",
                description: "Positioned to serve remote communities across northeastern CAR",
              },
              {
                icon: <Users className="w-6 h-6 text-[#F2994A]" />,
                title: "Community Access",
                description: "Direct connection to vulnerable populations in need of assistance",
              },
              {
                icon: <Globe className="w-6 h-6 text-[#9B59B6]" />,
                title: "Regional Hub",
                description: "Coordination center for international humanitarian partnerships",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="text-center p-6 bg-gray-50 rounded-xl"
              >
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Join Our Mission?</h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Whether you're an individual looking to volunteer, an organization seeking partnership opportunities, or
              someone who wants to support our cause, we welcome you to be part of our humanitarian family.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-[#00A94F] px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                Become a Volunteer
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white/20 text-white border-2 border-white px-8 py-4 rounded-full font-semibold text-lg backdrop-blur-sm hover:bg-white/30 transition-colors"
              >
                Partner With Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
