"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Github, ExternalLink, Download, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Project {
  id: string
  title: string
  description: string
  longDescription: string
  image: string
  images: string[]
  tags: string[]
  github?: string
  liveUrl?: string
  playStore?: string
  youtube?: string
  featured: boolean
}

const projectsData: Project[] = [
  {
    id: "1",
    title: "Rima Mobile App",
    description: "A modern reading tracker mobile app to manage and organize your books",
    longDescription:
      "Rima is a mobile application built to help users manage their reading activities. The app allows users to track reading progress, organize book collections, create reading goals, and view detailed statistics. Designed with a clean interface and smooth user experience using Flutter and Firebase.",
    image: "/rima-playstore.png",
    images: [
      "/icon-fa.png",
      "/a.jpg",
      "/placeholder.svg?key=rima3"
    ],
    tags: ["Flutter", "Dart", "Laravel", "UI/UX"],
    github: "https://github.com/yourname/rima-reading-app",
    youtube: "https://youtu.be/mpfoDDav86g",
    playStore: "https://play.google.com/store/apps/details?id=com.bfour.rima_app&hl=id",
    featured: true,
  },
  {
    id: "2",
    title: "Rima Web App",
    description: "A web-based reading management platform connected with the Rima mobile app",
    longDescription:
      "Rima Web App is a companion platform for the Rima Reading Manager ecosystem. It provides users with the ability to manage their book collections, monitor reading progress, and access detailed analytics through a clean and responsive web interface. Built with React and Laravel API, the platform enables seamless synchronization with the mobile application, offering a consistent experience across devices.",
    image: "/rima-web.png",
    images: [
      "/placeholder.svg?key=rimaweb1",
      "/placeholder.svg?key=rimaweb2",
      "/placeholder.svg?key=rimaweb3"
    ],
    tags: ["React", "Laravel", "REST API", "UI/UX", "Responsive Design"],
    github: "https://github.com/yourname/rima-web",
    liveUrl: "https://rima-app.com",
    featured: true,
  },  
  {
    id: "3",
    title: "Vorka - Organization App",
    description: "App for managing organizational tasks, events, and member communication.",
    longDescription:
      "A full-featured social media platform with user profiles, feed, real-time messaging, notifications, and community features.",
    image: "/vorka.png",
    images: ["/placeholder.svg?key=p7qm2", "/placeholder.svg?key=k5jl8", "/placeholder.svg?key=n3wx1"],
    tags: ["Figma", "UI/UX Design", "Prototyping"],
    liveUrl: "https://www.figma.com/proto/mZexnywq6IDzQ40ClYxxRD/UI-HR-Management---Task-Management-for-Mobile-Apps--Community-?page-id=10063%3A3529&node-id=10078-1524&viewport=-1279%2C-280%2C0.27&t=R37ENYEuM21y9jgZ-1&scaling=min-zoom&content-scaling=fixed",
    youtube: "https://youtu.be/TFZ5yOGRq-s",
    featured: true,
  },
]

export function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [filter, setFilter] = useState("all")

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    const element = document.getElementById("projects")
    if (element) {
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const featuredProjects = projectsData.filter((p) => p.featured)
  const allProjects = projectsData

  const displayProjects = filter === "featured" ? featuredProjects : allProjects

  return (
    <section id="projects" className="section-py bg-gradient-to-b from-transparent via-accent/5 to-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-4 mb-12">
          <div className="inline-block">
            <div className="px-3 py-1 rounded-full bg-accent/10 border border-accent/30">
              <p className="text-xs font-semibold text-accent uppercase tracking-wider">Portfolio</p>
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Featured Projects</h2>
          <p className="text-lg text-muted-foreground">Explore my recent work and projects</p>
        </div>

        {/* Filter Buttons
        <div className="flex gap-3 mb-12">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === "all" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            All Projects
          </button>
          <button
            onClick={() => setFilter("featured")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === "featured" ? "bg-accent text-accent-foreground" : "bg-muted text-foreground hover:bg-muted/80"
            }`}
          >
            Featured
          </button>
        </div> */}

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {displayProjects.map((project, index) => (
            <div
              key={project.id}
              className={`group rounded-xl overflow-hidden bg-card border border-border hover:border-accent/50 transition-all duration-700 hover:shadow-xl ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
              }}
            >
              {/* Project Image */}
              <div className="relative h-56 overflow-hidden bg-muted">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Project Info */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="px-2 py-1 text-xs rounded bg-accent/10 text-accent font-medium">
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 3 && (
                    <span className="px-2 py-1 text-xs rounded bg-muted text-muted-foreground font-medium">
                      +{project.tags.length - 3}
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="flex gap-2 pt-4 border-t border-border">
                  {project.github && (
                    <Link href={project.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button size="sm" variant="outline" className="w-full gap-2 bg-transparent">
                        <Github className="w-4 h-4" />
                        Code
                      </Button>
                    </Link>
                  )}
                  {project.liveUrl && (
                    <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <Button size="sm" className="w-full gap-2 bg-primary hover:bg-primary/90">
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </Button>
                    </Link>
                  )}
                </div>

                {/* PlayStore Link */}
                <div className="flex gap-2 border-border">
                {project.playStore && (
                  <Link href={project.playStore} target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button size="sm" variant="outline" className="w-full gap-2 bg-transparent">
                      <Download className="w-4 h-4" />
                      PlayStore
                    </Button>
                  </Link>
                )}
                {project.youtube && (
                  <Link href={project.youtube} target="_blank" rel="noopener noreferrer" className="w-full">
                    <Button size="sm" variant="outline" className="w-full gap-2 bg-primary hover:bg-primary/90  text-white">
                      <Youtube className="w-4 h-4 text-white" />
                      Product Video
                    </Button>
                  </Link>
                )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div
          className={`text-center p-8 rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h3 className="text-2xl font-bold mb-4">Want to see more?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Check out my GitHub profile for more projects, contributions, and open source work.
          </p>
          <Link href="https://github.com/filsaff" target="_blank" rel="noopener noreferrer">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
              <Github className="w-5 h-5" />
              Visit GitHub
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
