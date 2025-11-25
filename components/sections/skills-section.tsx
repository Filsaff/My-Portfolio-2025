"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { Code2, Database, Palette, Cloud } from "lucide-react"

interface SkillCategory {
  name: string
  icon: React.ComponentType<any>
  skills: string[]
  color: string
}

const skillsData: SkillCategory[] = [
  {
    name: "Mobile",
    icon: Database,
    color: "from-purple-500 to-pink-500",
    skills: ["Flutter", "Dart", "Mobile UI/UX", "Firebase", "REST APIs", "SQLite"],
  },
  {
    name: "Frontend",
    icon: Code2,
    color: "from-blue-500 to-cyan-500",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Shadcn/ui", "Bootstrap"],
  },
  {
    name: "Backend",
    icon: Database,
    color: "from-purple-500 to-pink-500",
    skills: ["Node.js", "Express", "PostgreSQL", "Laravel", "REST APIs", "MySQL"],
  },
  {
    name: "Design",
    icon: Palette,
    color: "from-orange-500 to-red-500",
    skills: ["Figma", "UI/UX Design", "Prototyping", "Design Systems", "Accessibility", "Responsive Design"],
  },
]

export function SkillsSection() {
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

    const element = document.getElementById("skills")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="section-py bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-4 mb-16">
          <div className="inline-block">
            <div className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
              <p className="text-xs font-semibold text-accent uppercase tracking-wider">Skills & Tech Stack</p>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Technical Expertise</h2>
          <p className="text-lg text-muted-foreground">Technologies and tools I work with to build amazing products</p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className={`group relative transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{
                  transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 rounded-xl blur transition-opacity duration-300" />

                <div className="relative p-6 rounded-xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg">
                  {/* Icon */}
                  <div className="mb-4 inline-block p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>

                  {/* Category Name */}
                  <h3 className="text-lg font-semibold mb-4 text-foreground group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>

                  {/* Skills List */}
                  <ul className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <li key={skillIndex} className="text-sm text-muted-foreground flex items-center gap-2 group/item">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent/40 group-hover/item:bg-accent transition-colors" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        {/* Additional Skills */}
        <div
          className={`mt-16 p-8 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-xl font-semibold mb-4">Other Competencies</h3>
          <div className="flex flex-wrap gap-3">
            {[
              "Agile/Scrum",
              "Problem Solving",
              "Team Leadership",
              "Client Communication",
              "Performance Optimization",
              "Network Administration",
              "API Design",
              "Testing & QA",
            ].map((skill, index) => (
              <span
                key={index}
                className="px-4 py-2 rounded-full bg-background border border-border text-sm font-medium hover:border-accent/50 hover:text-accent transition-colors cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
