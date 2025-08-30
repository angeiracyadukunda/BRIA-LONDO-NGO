"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { fadeIn, staggerContainer, textVariant, slideIn, zoomIn } from "@/lib/animation-utils"
import PageHeader from "@/components/page-header"
import {
  EnhancedValueCard,
  EnhancedTeamMember,
  AnimatedCounter,
  InteractiveTimeline,
} from "../../components/enhanced-components"
import { Heart, Users, Clock, Globe, Lightbulb, HandHeart, Award, Target, Shield } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useRef } from "react"

export default function WhoWeArePage() {
  const { scrollY } = useScroll()
  const aboutRef = useRef(null)

  // Parallax effects
  const y1 = useTransform(scrollY, [0, 1000], [0, -100])
  const y2 = useTransform(scrollY, [0, 1000], [0, 100])

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 mx-4 md:mx-8 lg:mx-12 xl:mx-16 rounded-xl overflow-hidden shadow-2xl">
      <PageHeader
        title="Who We Are"
        subtitle="Discover our journey, values, and the dedicated team behind Bria Londo's humanitarian mission in Central Africa"
      />

      {/* Enhanced About Section */}
      <section ref={aboutRef} className="py-20 bg-white relative overflow-hidden">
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
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              variants={slideIn("right", "tween", 0.2, 1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="mb-6"
              >
                <Badge className="bg-[#00A94F] hover:bg-[#009944] text-white px-4 py-2 text-sm">🌍 Our Story</Badge>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800 leading-tight">
                About{" "}
                <span className="bg-gradient-to-r from-[#00A94F] to-[#009944] bg-clip-text text-transparent">
                  Bria Londo
                </span>
              </h2>

              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  Bria Londo is a national humanitarian NGO based in the Central African Republic. Founded in{" "}
                  <span className="font-semibold text-[#00A94F]">February 2014</span> in the Fadama District of Bria,
                  our organization emerged from the urgent need to address the growing humanitarian crisis affecting
                  communities due to military conflicts, political instability, and natural disasters.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  Since our inception, Bria Londo has expanded its reach with strategic plans for bases in Birao and
                  Bangui, enabling us to better serve vulnerable populations across the country with comprehensive
                  humanitarian assistance.
                </motion.p>
              </div>

              {/* Statistics */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="mt-10 grid grid-cols-3 gap-6"
              >
                {[
                  { number: 10, suffix: "+", label: "Years of Service", color: "#00A94F" },
                  { number: 2500, suffix: "+", label: "Lives Impacted", color: "#F2994A" },
                  { number: 5, suffix: "", label: "Active Programs", color: "#9B59B6" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="text-center p-4 rounded-xl"
                    style={{ backgroundColor: `${stat.color}10` }}
                  >
                    <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              variants={slideIn("left", "tween", 0.4, 1)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative">
                {/* Main Image */}
                <motion.div whileHover={{ scale: 1.02 }} className="rounded-2xl overflow-hidden shadow-2xl relative">
                  <Image
                    src="/placeholder.svg?height=500&width=600"
                    alt="Bria Londo team working in the field"
                    width={600}
                    height={500}
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </motion.div>

                {/* Floating Stats Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, y: 50 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                  className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00A94F] to-[#009944] rounded-full flex items-center justify-center">
                      <Award className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-800">Founded</p>
                      <p className="text-2xl font-bold text-[#00A94F]">2014</p>
                    </div>
                  </div>
                </motion.div>

                {/* Decorative Elements */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="absolute -top-6 -left-6 w-16 h-16 bg-[#F2C94C]/20 rounded-full"
                />
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                  className="absolute top-10 -right-4 w-8 h-8 bg-[#00A94F]/30 rounded-full"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Vision & Mission */}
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
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Vision & Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Guiding principles that drive our humanitarian work and shape our impact in Central Africa
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.2, 0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12"
          >
            <motion.div variants={zoomIn(0.2, 0.8)} className="group">
              <Card className="h-full border-0 shadow-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#00A94F]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-10 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 bg-gradient-to-br from-[#00A94F] to-[#009944] rounded-2xl flex items-center justify-center mb-8 shadow-xl"
                  >
                    <Lightbulb className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-6 text-gray-800">Our Vision</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    To build a resilient society where every individual, regardless of their background or circumstance,
                    has the opportunity to live with dignity, safety, and access to basic human needs.
                  </p>

                  {/* Decorative element */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-[#00A94F]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={zoomIn(0.4, 0.8)} className="group">
              <Card className="h-full border-0 shadow-2xl overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#F2994A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <CardContent className="p-10 relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: -5 }}
                    className="w-20 h-20 bg-gradient-to-br from-[#F2994A] to-[#F2C94C] rounded-2xl flex items-center justify-center mb-8 shadow-xl"
                  >
                    <Target className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h3>
                  <p className="text-lg text-gray-600 leading-relaxed">
                    To provide timely, relevant, and dignified humanitarian aid to the most vulnerable and destitute
                    populations affected by conflict, displacement, and disasters across the Central African Republic.
                  </p>

                  {/* Decorative element */}
                  <div className="absolute top-6 right-6 w-12 h-12 bg-[#F2994A]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Core Values */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These fundamental principles guide every aspect of our humanitarian work and define our approach to
              community assistance
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              {
                icon: <HandHeart className="w-8 h-8 text-white" />,
                title: "Compassion",
                description:
                  "Acting with empathy and genuine care for every individual we serve, understanding their unique circumstances and needs.",
              },
              {
                icon: <Globe className="w-8 h-8 text-white" />,
                title: "Neutrality",
                description:
                  "Providing aid based solely on need, maintaining independence from political, religious, or ethnic affiliations.",
              },
              {
                icon: <Users className="w-8 h-8 text-white" />,
                title: "Empowerment",
                description:
                  "Promoting community involvement, local capacity building, and sustainable development initiatives.",
              },
              {
                icon: <Heart className="w-8 h-8 text-white" />,
                title: "Transparency",
                description:
                  "Ensuring complete accountability in all operations, maintaining open communication with stakeholders.",
              },
              {
                icon: <Clock className="w-8 h-8 text-white" />,
                title: "Collaboration",
                description:
                  "Working alongside international partners, local stakeholders, and community leaders for maximum impact.",
              },
              {
                icon: <Shield className="w-8 h-8 text-white" />,
                title: "Integrity",
                description:
                  "Upholding the highest ethical standards in all our actions and maintaining trust with communities we serve.",
              },
            ].map((value, index) => (
              <motion.div key={index} variants={fadeIn("up", 0.1 * index)}>
                <EnhancedValueCard
                  icon={value.icon}
                  title={value.title}
                  description={value.description}
                  index={index}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Enhanced Leadership & Team */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Leadership & Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Meet the passionate individuals who drive our mission forward and make our humanitarian impact possible
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.1, 0.2)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          >
            {[
              {
                name: "Team Member 1",
                position: "Executive Director",
                description:
                  "Leading humanitarian efforts with extensive experience in crisis response and community development across Central Africa.",
                image: "/placeholder.svg?height=400&width=300&text=Team+Member+1",
              },
              {
                name: "Team Member 2",
                position: "Program Director",
                description:
                  "Overseeing field operations and program implementation with expertise in WASH and food security initiatives.",
                image: "/placeholder.svg?height=400&width=300&text=Team+Member+2",
              },
              {
                name: "Team Member 3",
                position: "Community Liaison",
                description:
                  "Building bridges between communities and aid organizations, ensuring culturally sensitive and effective interventions.",
                image: "/placeholder.svg?height=400&width=300&text=Team+Member+3",
              },
            ].map((member, index) => (
              <motion.div key={index} variants={zoomIn(0.1 * index, 0.6)}>
                <EnhancedTeamMember
                  name={member.name}
                  position={member.position}
                  description={member.description}
                  image={member.image}
                  index={index}
                />
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            variants={fadeIn("up", 0.5)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Extended Team</h3>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                Our impact is made possible by a dedicated network of field workers, community liaisons, volunteer
                groups, and local partners who work tirelessly to implement our programs and support communities across
                the Central African Republic. Together, we form a unified force for positive change.
              </p>

              <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { number: 25, suffix: "+", label: "Field Workers" },
                  { number: 50, suffix: "+", label: "Volunteers" },
                  { number: 15, suffix: "", label: "Local Partners" },
                  { number: 8, suffix: "", label: "Communities" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-[#00A94F] mb-1">
                      <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                    </div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            variants={textVariant(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A timeline of our growth, achievements, and expanding impact in humanitarian assistance
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <InteractiveTimeline
              items={[
                {
                  year: "2014",
                  title: "Foundation",
                  description:
                    "Bria Londo was established in February 2014 in the Fadama District of Bria, responding to the urgent humanitarian crisis in the Central African Republic.",
                },
                {
                  year: "2016",
                  title: "First Major Program",
                  description:
                    "Launched our first comprehensive WASH program, providing clean water access to over 500 families in rural communities.",
                },
                {
                  year: "2018",
                  title: "Expansion to Mental Health",
                  description:
                    "Introduced mental health and psychosocial support services, recognizing the critical need for trauma recovery in conflict-affected areas.",
                },
                {
                  year: "2020",
                  title: "COVID-19 Response",
                  description:
                    "Rapidly adapted our programs to address pandemic challenges, providing emergency health support and community education.",
                },
                {
                  year: "2022",
                  title: "Partnership Growth",
                  description:
                    "Established strategic partnerships with international organizations including OXFAM, expanding our reach and impact.",
                },
                {
                  year: "2024",
                  title: "Future Vision",
                  description:
                    "Planning expansion to Bangui and Birao, with new programs in education and sustainable development initiatives.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
