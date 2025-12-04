"use client"

import { useEffect, useState } from "react"
import { Briefcase, Award } from "lucide-react"

export function AboutSection() {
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

    const element = document.getElementById("about")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" className="section-py bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-4 mb-12">
          <div className="inline-block">
            <div className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
              <p className="text-xs font-semibold text-accent uppercase tracking-wider">About Me</p>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Professional Overview</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div
            className={`space-y-6 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
            }`}
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&#39;m an Informatics Engineering student at Politeknik Elektronika Negeri Surabaya focusing on mobile and web development. I&#39;m passionate about building efficient, user-centered applications and continuously expanding my skills in modern technologies.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently learning and developing projects in mobile and web development. I focus on building modern applications using technologies such as React, Next.js, and Flutter, while also exploring backend fundamentals and cloud concepts. Always eager to improve my skills and apply best practices in every project I work on.
            </p>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="space-y-2">
                <p className="text-3xl font-bold gradient-text">3+</p>
                <p className="text-sm text-muted-foreground">Years of Experience</p>
              </div>
              <div className="space-y-2">
                <p className="text-3xl font-bold gradient-text">20+</p>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Right - Stats Cards */}
          <div
            className={`space-y-4 transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            {/* Experience Card */}
            <div className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all hover:shadow-lg group cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Development Experience</h3>
                  <p className="text-sm text-muted-foreground">2024 until Now</p>
                </div>
                <Briefcase className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Fullstack Mobile Developer</li>
                <li>• Scrum Master Asisstant</li>
                <li>• Java Game Developer</li>
                <li>• Junior Network Administrator</li>
              </ul>
            </div>

            {/* Expertise Card */}
            <div className="p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all hover:shadow-lg group cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">Key Expertise</h3>
                  <p className="text-sm text-muted-foreground">Technical Skills</p>
                </div>
                <Award className="w-6 h-6 text-accent group-hover:scale-110 transition-transform" />
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Mobile: Flutter, Dart</li>
                <li>• Frontend: React, Next.js, Tailwind</li>
                <li>• Backend: Node.js, Laravel, PostgreSQL</li>
                <li>• Tools: Git, Figma, VsCode, AWS</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
