"use client"

import { useEffect, useState } from "react"
import { Trophy, Star } from "lucide-react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  category: "award" | "recognition"
  image: string
}

const achievementsData: Achievement[] = [
  {
    id: "1",
    title: "Best Human Capital Award",
    description: "One of the top 10 best Human Capital on PdBL PENS 2025",
    category: "award",
    image: "/developer-award-certificate.jpg",
  },
  // {
  //   id: "2",
  //   title: "Full Stack Developer Excellence",
  //   description: "Complete full-stack development expertise recognized",
  //   category: "recognition",
  //   image: "/full-stack-developer-award.jpg",
  // },
  {
    id: "3",
    title: "Top 1 Backend Architecture Award",
    description: "First place in Backend Architecture on PdBL PENS 2025",
    category: "award",
    image: "/ux-design-award.jpg",
  },
  {
    id: "4",
    title: "Top 2 Mobile Award",
    description: "Second place at Mobile App Development PDBL PENS 2025",
    category: "award",
    image: "/hackathon-winner-trophy.jpg",
  },
]

const certifications = [
  { name: "Junior Network Administrator", issuer: "Digitalent Scholarship", year: "2025", link: "https://digitalent.kominfo.go.id/cek-sertifikat"},
  { name: "AWS Academy Graduate - Cloud Foundations", issuer: "Amazon Web Services", year: "2025", link: "https://www.credly.com/badges/903f82dc-71f0-434e-9e7a-5c70de9e3ecb/public_url"},
]

export function AchievementsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    const element = document.getElementById("achievements")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const nextSlide = () => {
    setSelectedIndex((prev) => (prev + 1) % achievementsData.length)
  }

  const prevSlide = () => {
    setSelectedIndex((prev) => (prev - 1 + achievementsData.length) % achievementsData.length)
  }

  return (
    <section id="achievements" className="section-py bg-gradient-to-b from-white via-accent/3 to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8">
        {/* Achievement Gallery Section */}
        <div className="mb-20 md:mb-28">
          {/* Section Header */}
          <div className="space-y-4 mb-12">
            <div className="inline-block">
              <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
                <p className="text-xs font-semibold text-primary uppercase tracking-wider">Highlights</p>
              </div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">My Recent Achievements</h2>
          </div>

          {/* Interactive Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-8">
            {achievementsData.map((achievement, index) => (
              <div
                key={achievement.id}
                className={`relative h-24 md:h-42 rounded-lg overflow-hidden cursor-pointer transition-all duration-300 ${
                  selectedIndex === index ? "ring-2 ring-accent ring-offset-2" : ""
                } ${hoveredIndex === index ? "scale-105" : ""}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onClick={() => setSelectedIndex(index)}
              >
                <img
                  src={achievement.image || "/placeholder.svg"}
                  alt={achievement.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
              </div>
            ))}
          </div>

          {/* Featured Achievement Display */}
          <div className="relative rounded-2xl overflow-hidden bg-white border border-primary/20 shadow-lg min-h-96">
            {/* Featured Image */}
            <div className="relative h-80 md:h-124 overflow-hidden">
              <img
                src={achievementsData[selectedIndex].image || "/placeholder.svg"}
                alt={achievementsData[selectedIndex].title}
                className="w-full h-full object-cover transition-transform duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 h-[40%] bg-linear-to-t from-background via-transparent to-transparent" />
            </div>

            {/* Featured Content - Bottom Section */}
            <div className="p-6 md:p-8 space-y-4">
              <div className="flex items-center gap-2">
                {achievementsData[selectedIndex].category === "award" ? (
                  <Trophy className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Star className="w-5 h-5 text-blue-500" />
                )}
                <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                  {achievementsData[selectedIndex].category}
                </span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                {achievementsData[selectedIndex].title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">{achievementsData[selectedIndex].description}</p>
            </div>

            {/* Navigation Controls */}
            <div className="absolute bottom-6 right-6 flex gap-2">
              <button
                onClick={prevSlide}
                className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 transition-all active:shadow-inner active:scale-95"
                aria-label="Previous achievement"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 transition-all active:shadow-inner active:scale-95"
                aria-label="Next achievement"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Certifications Section */}
        <div className="p-8 md:p-10 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30">
          <div className="space-y-2 mb-8">
            <h3 className="text-2xl md:text-3xl font-bold">Active Certifications</h3>
            <p className="text-muted-foreground">Industry recognized credentials</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <a
                key={index}
                href={cert.link}
                target="_blank"
                className="p-6 rounded-xl bg-white border border-primary/20 hover:border-accent/50 transition-all hover:shadow-lg active:shadow-inner active:scale-95 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors flex-shrink-0">
                    <Trophy className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                      {cert.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                    <p className="text-xs text-primary font-semibold mt-2">{cert.year}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
