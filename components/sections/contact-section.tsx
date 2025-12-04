"use client"

import type React from "react"

import { useState } from "react"
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, MessageCircle } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const [statusMessage, setStatusMessage] = useState("")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setStatusMessage("Message sent successfully! I will get back to you soon.")
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        })
        setTimeout(() => setSubmitStatus("idle"), 5000)
      } else {
        setSubmitStatus("error")
        setStatusMessage("Failed to send message. Please try again.")
        setTimeout(() => setSubmitStatus("idle"), 5000)
      }
    } catch (error) {
      setSubmitStatus("error")
      setStatusMessage("An error occurred. Please try again later.")
      setTimeout(() => setSubmitStatus("idle"), 5000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="section-py bg-gradient-to-b from-white via-primary/5 to-accent/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-6 lg:px-8">
        {/* Section Header */}
        <div className="space-y-4 mb-12 text-center">
          <div className="inline-block mx-auto">
            <div className="px-3 py-1 rounded-full bg-primary/10 border border-primary/30">
              <p className="text-xs font-semibold text-primary uppercase tracking-wider">Get In Touch</p>
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">Let's Work Together</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? I'd love to hear from you.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-12">
          <a
            href="mailto:filsafelang@gmail.com"
            className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-lg bg-white border border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all hover:shadow-md active:shadow-inner active:scale-95 text-xs md:text-sm"
          >
            <Mail className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="font-medium hidden sm:inline">Email</span>
          </a>

          <a
            href="tel:+6287758718613"
            className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-lg bg-white border border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all hover:shadow-md active:shadow-inner active:scale-95 text-xs md:text-sm"
          >
            <Phone className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="font-medium hidden sm:inline">Phone</span>
          </a>
          <a
            href="https://wa.me/6287758718613"
            className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-lg bg-white border border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all hover:shadow-md active:shadow-inner active:scale-95 text-xs md:text-sm"
          >
            <MessageCircle className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="font-medium hidden sm:inline">Whatsapp</span>
          </a>

          {/* <a
            href="https://maps.google.com/?q=Jakarta,Indonesia"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-2 rounded-lg bg-white border border-primary/30 hover:border-primary/50 hover:bg-primary/5 transition-all hover:shadow-md active:shadow-inner active:scale-95 text-xs md:text-sm"
          >
            <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="font-medium hidden sm:inline">Location</span>
          </a> */}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto">
          <div className="p-6 md:p-10 rounded-2xl bg-gradient-to-br from-white to-primary/5 border border-primary/20 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Subject Field */}
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Inquiry"
                  className="w-full px-4 py-3 rounded-lg bg-white border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg bg-white border border-primary/20 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
              </div>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{statusMessage}</p>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="flex items-center gap-3 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{statusMessage}</p>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 active:shadow-inner active:scale-[0.98] text-white h-12 text-base font-semibold gap-2 flex items-center justify-center rounded-lg transition-all duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <span className="animate-spin">⏳</span>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </button>

              <p className="text-center text-sm text-muted-foreground">I'll get back to you within 24 hours.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
