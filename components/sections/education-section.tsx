"use client"

import { useEffect, useState } from "react"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

interface EducationItem {
  school: string
  degree: string
  field: string
  period: string
  location: string
  description: string
  level: "sma" | "university"
}

const educationData: EducationItem[] = [
  {
    level: "sma",
    school: "SMA Negeri 15 Surabaya",
    degree: "Sekolah Menengah Atas",
    field: "Science",
    period: "2020 - 2023",
    location: "Surabaya, Indonesia",
    description:
      "Completed high school with focus on mathematics and science. Participated in programming competitions.",
  },
  {
    level: "university",
    school: "Politeknik Elektronika Negeri Surabaya (PENS)",
    degree: "Bachelor of Engineering",
    field: "Computer Science",
    period: "2023 - Now",
    location: "Surabaya, Indonesia",
    description:
      "Specialized in Mobile Development, Web Development, Software Engineering, and UI/UX design. Active member of tech clubs and hackathons.",
  },
]

export function EducationSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("education")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const smaEducation = educationData.filter((e) => e.level === "sma")
  const universityEducation = educationData.filter((e) => e.level === "university")

  return (
    <section id="education" className="section-py bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-4 mb-16">
          <div className="inline-block">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider">Education</p>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Learning Journey</h2>
          <p className="text-lg text-muted-foreground">My academic background and educational experiences</p>
        </div>

        {/* SMA Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-primary" />
            High School
          </h3>
          <div className="space-y-6">
            {smaEducation.map((item, index) => (
              <div
                key={index}
                className={`group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold group-hover:text-primary transition-colors">{item.school}</h4>
                    <p className="text-accent font-medium mt-1">{item.degree}</p>
                    <p className="text-sm text-muted-foreground">{item.field}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    {item.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    {item.location}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* University Section */}
        <div>
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-accent" />
            University
          </h3>
          <div className="space-y-6">
            {universityEducation.map((item, index) => (
              <div
                key={index}
                className={`group p-6 rounded-xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: isVisible ? `${(index + 1) * 100}ms` : "0ms",
                }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="text-xl font-semibold group-hover:text-primary transition-colors">{item.school}</h4>
                    <p className="text-accent font-medium mt-1">{item.degree}</p>
                    <p className="text-sm text-muted-foreground">{item.field}</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-accent" />
                    {item.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-accent" />
                    {item.location}
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
