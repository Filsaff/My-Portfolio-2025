"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ChevronDown, Github, Linkedin, Mail, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section className="relative min-h-[calc(100vh-80px)] pt-16 md:pt-24 pb-12 md:pb-20 flex items-center overflow-hidden">
      <div className="absolute top-20 right-0 w-80 h-80 bg-accent/8 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 left-0 w-72 h-72 bg-primary/8 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8 w-full">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left Content */}
          <div
            className={`space-y-6 md:space-y-8 transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            } w-full`}
          >
            <div className="inline-block">
              <div className="px-3 py-1.5 rounded-full bg-gradient-to-r from-accent/20 to-primary/20 border border-accent/40 backdrop-blur-sm">
                <p className="text-xs md:text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  Welcome to my portfolio
                </p>
              </div>
            </div>

            <div className="space-y-3 md:space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-balance">
                Hi, I&apos;m <span className="gradient-text-subtle">Filsaf Aelang</span>
              </h1>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed text-pretty max-w-lg">
              Informatics Engineering Student At Politeknik Elektronika Negeri Surabaya. Passionate in Mobile Developer & Web Developer.
              </p>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap gap-3">
              <Link
                href="https://github.com/filsaff"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all hover:scale-105 active:shadow-inner active:scale-95"
              >
                <Github className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-sm font-medium">GitHub</span>
              </Link>
              <Link
                href="https://www.linkedin.com/in/m-filsaf-aelang-abilt-07929836a"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all hover:scale-105 active:shadow-inner active:scale-95"
              >
                <Linkedin className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-sm font-medium">LinkedIn</span>
              </Link>
              <Link
                href="mailto:filsafelang@gmail.com"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 transition-all hover:scale-105 active:shadow-inner active:scale-95"
              >
                <Mail className="w-4 h-4 md:w-5 md:h-5" />
                <span className="text-sm font-medium">Email</span>
              </Link>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Link href="#projects">
                <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground h-11 px-6 md:px-8 text-sm md:text-base active:shadow-inner active:scale-95 transition-all">
                  View My Work
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="#contact">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto h-11 px-6 md:px-8 text-sm md:text-base border-primary/30 hover:bg-primary/5 hover:text-primary bg-white active:shadow-inner active:scale-95 transition-all"
                >
                  Get In Touch
                </Button>
              </Link>
            </div>
          </div>

          {/* Right - Hero Image */}
          <div
            className={`relative flex flex-row justify-between items-center transition-all duration-1000 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex-1 pr-8 hidden md:block">
              {/* ...konten utama di sini... */}
            </div>
            <div className="">
              <img
                src="/professional-portrait-of-a-developer-in-modern-off.png"
                alt="M. Filsaf Aelang Abilt - Professional Portrait"
                className="h-full w-auto object-cover"
              />
              {/* Subtle overlay */} 
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/20 rounded-2xl pointer-events-none" />
            </div>

            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-accent/15 rounded-full blur-2xl -z-10" />
            <div className="absolute -top-4 -left-4 w-40 h-40 bg-primary/15 rounded-full blur-2xl -z-10" />
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 md:mt-16">
          <Link
            href="#about"
            className="flex flex-col items-center gap-2 text-foreground/50 hover:text-accent transition-colors animate-bounce"
          >
            <span className="text-xs md:text-sm font-medium">Scroll to explore</span>
            <ChevronDown className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
