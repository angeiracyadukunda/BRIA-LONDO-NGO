"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Heart, ChevronDown, Globe, Sun, Moon, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [language, setLanguage] = useState("EN")
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode)
    // In a real implementation, you would toggle a class on the body or use a theme context
  }

  const toggleLanguage = () => {
    setLanguage(language === "EN" ? "FR" : "EN")
  }

  return (
    <div className="h-20 sm:h-24">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-500", scrolled ? "py-2" : "py-4")}
      >
        <div className="container mx-auto px-4">
          <motion.div
            className={cn(
              "flex items-center justify-between rounded-full transition-all duration-500",
              scrolled
                ? "bg-white/80 backdrop-blur-md shadow-lg py-2 px-4"
                : "bg-white/60 backdrop-blur-sm py-3 px-6 mx-2 sm:mx-6 mt-2 shadow-md",
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 z-10">
              <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="w-10 h-10 bg-[#00A94F] rounded-full flex items-center justify-center"
              >
                <Heart className="w-6 h-6 text-white" />
              </motion.div>
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl font-bold text-[#00A94F]"
              >
                Bria Londo
              </motion.span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {[
                { name: "WELCOME", path: "/" },
                { name: "WHO WE ARE", path: "/who-we-are" },
                { name: "AREAS OF INTERVENTION", path: "/areas", hasDropdown: true },
                { name: "ACHIEVEMENTS", path: "/achievements" },
                { name: "BULLETINS", path: "/bulletins" },
                { name: "CONTACTS", path: "/contacts" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="relative group"
                >
                  <Link
                    href={item.path}
                    className={cn(
                      "relative px-4 py-2 rounded-full font-medium transition-colors flex items-center gap-1",
                      pathname === item.path ? "text-[#00A94F] bg-[#00A94F]/10" : "text-gray-700 hover:text-[#00A94F]",
                    )}
                  >
                    {item.name}
                    {item.hasDropdown && <ChevronDown className="w-4 h-4" />}

                    {/* Animated underline */}
                    <motion.span
                      className="absolute bottom-0 left-0 h-0.5 bg-[#00A94F] rounded-full"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    />
                  </Link>

                  {/* Dropdown */}
                  {item.hasDropdown && (
                    <div className="absolute left-0 mt-1 w-64 bg-white/90 backdrop-blur-md shadow-lg rounded-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                      <div className="py-2">
                        {["WASH", "MENTAL HEALTH", "FOOD SAFETY", "PROTECTION", "EDUCATION"].map((subItem, idx) => (
                          <Link
                            key={idx}
                            href={`/areas/${subItem.toLowerCase().replace(" ", "-")}`}
                            className="block px-4 py-2 text-gray-700 hover:bg-[#00A94F]/10 hover:text-[#00A94F] transition-colors"
                          >
                            {subItem}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Right Side Controls */}
            <div className="hidden lg:flex items-center space-x-3">
              {/* Language Switcher */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleLanguage}
                className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{language}</span>
              </motion.button>

              {/* Theme Toggle */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleDarkMode}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.button>

              {/* Donate Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-[#00A94F] hover:bg-[#009944] text-white rounded-full px-6">Donate</Button>
              </motion.div>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 top-20 z-40 bg-white/95 backdrop-blur-md lg:hidden overflow-auto"
          >
            <div className="container mx-auto px-4 py-6">
              <div className="flex flex-col space-y-4">
                <Link
                  href="/"
                  className={cn(
                    "px-4 py-3 rounded-full font-medium",
                    pathname === "/" ? "bg-[#00A94F]/10 text-[#00A94F]" : "text-gray-700",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  WELCOME
                </Link>
                <Link
                  href="/who-we-are"
                  className={cn(
                    "px-4 py-3 rounded-full font-medium",
                    pathname === "/who-we-are" ? "bg-[#00A94F]/10 text-[#00A94F]" : "text-gray-700",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  WHO WE ARE
                </Link>

                <div className="px-4 py-3 rounded-full font-medium text-gray-700">AREAS OF INTERVENTION</div>
                <div className="pl-6 flex flex-col space-y-2">
                  {["WASH", "MENTAL HEALTH", "FOOD SAFETY", "PROTECTION", "EDUCATION"].map((item, idx) => (
                    <Link
                      key={idx}
                      href={`/areas/${item.toLowerCase().replace(" ", "-")}`}
                      className="px-4 py-2 rounded-full text-gray-600 hover:bg-[#00A94F]/10 hover:text-[#00A94F]"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/achievements"
                  className={cn(
                    "px-4 py-3 rounded-full font-medium",
                    pathname === "/achievements" ? "bg-[#00A94F]/10 text-[#00A94F]" : "text-gray-700",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  ACHIEVEMENTS
                </Link>
                <Link
                  href="/bulletins"
                  className={cn(
                    "px-4 py-3 rounded-full font-medium",
                    pathname === "/bulletins" ? "bg-[#00A94F]/10 text-[#00A94F]" : "text-gray-700",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  BULLETINS
                </Link>
                <Link
                  href="/contacts"
                  className={cn(
                    "px-4 py-3 rounded-full font-medium",
                    pathname === "/contacts" ? "bg-[#00A94F]/10 text-[#00A94F]" : "text-gray-700",
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  CONTACTS
                </Link>

                <div className="flex items-center justify-between pt-4 border-t mt-4">
                  <div className="flex space-x-4">
                    <button
                      onClick={toggleLanguage}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-gray-100"
                    >
                      <Globe className="w-4 h-4" />
                      <span>{language}</span>
                    </button>
                    <button onClick={toggleDarkMode} className="p-2 rounded-full bg-gray-100">
                      {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                    </button>
                  </div>
                  <Button className="bg-[#00A94F] hover:bg-[#009944] text-white rounded-full px-6">Donate</Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
