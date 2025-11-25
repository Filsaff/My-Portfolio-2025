"use client"

import { useEffect, useRef } from "react"

export function CursorGlow() {
  const cursorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + "px"
        cursorRef.current.style.top = e.clientY + "px"
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div
      ref={cursorRef}
      className="fixed w-8 h-8 pointer-events-none z-50 transform -translate-x-1/2 -translate-y-1/2 opacity-30"
      style={{
        background: "radial-gradient(circle, var(--color-accent), transparent)",
        filter: "blur(20px)",
      }}
    />
  )
}
