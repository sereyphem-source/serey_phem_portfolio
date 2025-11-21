"use client"

import { useEffect, useState } from "react"

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false)

  useEffect(() => {
    // Dark mode toggle
    if (darkMode) {
      document.documentElement.style.setProperty("--primary", "#60a5fa")
      document.documentElement.style.setProperty("--secondary", "#1f2937")
      document.documentElement.style.setProperty("--accent", "#06b6d4")
      document.documentElement.style.setProperty("--light", "#1f2937")
      document.documentElement.style.setProperty("--text-dark", "#f1f5f9")
      document.documentElement.style.setProperty("--text-light", "#0f172a")
      document.documentElement.style.setProperty("--border", "#374151")
      document.body.style.background = "#0f172a"
    } else {
      document.documentElement.style.setProperty("--primary", "#2563eb")
      document.documentElement.style.setProperty("--secondary", "#1e293b")
      document.documentElement.style.setProperty("--accent", "#0ea5e9")
      document.documentElement.style.setProperty("--light", "#f1f5f9")
      document.documentElement.style.setProperty("--text-dark", "#0f172a")
      document.documentElement.style.setProperty("--text-light", "#f8fafc")
      document.documentElement.style.setProperty("--border", "#e2e8f0")
      document.body.style.background = "white"
    }
  }, [darkMode])

  useEffect(() => {
    // Intersection Observer for scroll animations
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible")
          // Stagger animation for child elements with randomized delays
          const children = entry.target.querySelectorAll(".stagger-item")
          children.forEach((child, index) => {
            ;(child as HTMLElement).style.animationDelay = `${index * 0.1}s`
            ;(child as HTMLElement).classList.add("animate-slide-up-fade")
          })
        }
      })
    }, observerOptions)

    document.querySelectorAll(".scroll-animate").forEach((el) => {
      observer.observe(el)
    })

    const createFloatingElements = () => {
      const sections = document.querySelectorAll("section")
      sections.forEach((section) => {
        const floatingDiv = document.createElement("div")
        floatingDiv.className = "absolute rounded-full opacity-10 blur-xl animate-blob"
        floatingDiv.style.width = Math.random() * 300 + 100 + "px"
        floatingDiv.style.height = floatingDiv.style.width
        floatingDiv.style.background = "linear-gradient(135deg, #3b82f6, #8b5cf6)"
        floatingDiv.style.top = Math.random() * 100 + "%"
        floatingDiv.style.left = Math.random() * 100 + "%"
        floatingDiv.style.zIndex = "-1"

        if (section.style.position !== "absolute" && section.style.position !== "fixed") {
          section.style.position = "relative"
        }
        section.appendChild(floatingDiv)
      })
    }
    createFloatingElements()

    document.addEventListener("mousemove", (e) => {
      const cards = document.querySelectorAll(".project-card, .skill-card")
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        ;(card as HTMLElement).style.setProperty("--mouse-x", `${x}px`)
        ;(card as HTMLElement).style.setProperty("--mouse-y", `${y}px`)
      })
    })

    // Mobile Menu Toggle
    const hamburger = document.getElementById("hamburger")
    const navLinks = document.getElementById("navLinks")

    hamburger?.addEventListener("click", () => {
      hamburger.classList.toggle("active")
      navLinks?.classList.toggle("active")
    })

    // Close menu when link is clicked
    document.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        hamburger?.classList.remove("active")
        navLinks?.classList.remove("active")
      })
    })

    // Smooth Scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault()
        const href = this.getAttribute("href")
        const element = href ? document.querySelector(href) : null
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          })
        }
      })
    })

    // Parallax effect on hero section
    window.addEventListener("scroll", () => {
      const scrollPosition = window.scrollY

      const hero = document.querySelector(".hero")
      if (hero) {
        ;(hero as HTMLElement).style.backgroundPosition = `0px ${scrollPosition * 0.5}px`
      }

      const floatingElements = document.querySelectorAll(".animate-blob")
      floatingElements.forEach((el, index) => {
        const offset = scrollPosition * (0.2 + index * 0.05)
        ;(el as HTMLElement).style.transform = `translateY(${offset}px)`
      })
    })

    // Active nav link on scroll
    window.addEventListener("scroll", () => {
      const sections = document.querySelectorAll("section")
      const navLinks = document.querySelectorAll(".nav-links a")

      let current = ""
      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        if (scrollY >= sectionTop - 200) {
          current = section.getAttribute("id") || ""
        }
      })

      navLinks.forEach((link) => {
        link.classList.remove("active-nav")
        if (link.getAttribute("href") === `#${current}`) {
          link.classList.add("active-nav")
        }
      })
    })

    // Form validation and submission
    const contactForm = document.getElementById("contactForm")
    contactForm?.addEventListener("submit", (e) => {
      e.preventDefault()
      const formData = new FormData(contactForm as HTMLFormElement)
      const data = Object.fromEntries(formData)
      console.log("[v0] Form submitted:", data)
      ;(contactForm as HTMLFormElement).reset()
      // Add success message
      alert("Message sent successfully! I will get back to you soon.")
    })

    document.querySelectorAll(".skill-card").forEach((card) => {
      card.addEventListener("mouseenter", function () {
        this.classList.add("scale-up")
      })
      card.addEventListener("mouseleave", function () {
        this.classList.remove("scale-up")
      })
    })

    // Counter animation for stats
    const animateCounters = () => {
      const counters = document.querySelectorAll(".counter")
      counters.forEach((counter) => {
        const target = Number.parseInt((counter as HTMLElement).getAttribute("data-target") || "0")
        let current = 0
        const increment = target / 30

        const updateCount = () => {
          current += increment
          if (current < target) {
            ;(counter as HTMLElement).textContent = Math.ceil(current).toString()
            requestAnimationFrame(updateCount)
          } else {
            ;(counter as HTMLElement).textContent = target.toString()
          }
        }

        const counterElement = counter as HTMLElement
        const observer = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            updateCount()
            observer.unobserve(counterElement)
          }
        })

        observer.observe(counterElement)
      })
    }

    animateCounters()

    // Mouse glow effect
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX
      const y = e.clientY
      document.documentElement.style.setProperty("--mouse-x", `${x}px`)
      document.documentElement.style.setProperty("--mouse-y", `${y}px`)
    }

    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      observer.disconnect()
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --primary: #2563eb;
          --secondary: #1e293b;
          --accent: #0ea5e9;
          --light: #f1f5f9;
          --text-dark: #0f172a;
          --text-light: #f8fafc;
          --border: #e2e8f0;
          --mouse-x: 0px;
          --mouse-y: 0px;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: var(--text-dark);
          background: white;
          overflow-x: hidden;
          transition: all 0.3s ease;
        }

        /* NAVIGATION */
        nav {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 2rem;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
          z-index: 1000;
          display: flex;
          justify-content: space-between;
          align-items: center;
          animation: slideDown 0.5s ease;
          transition: all 0.3s ease;
        }

        body.dark-mode nav {
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
        }

        .nav-brand {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
          animation: fadeInLeft 0.6s ease;
        }

        .nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
        }

        .nav-links a {
          text-decoration: none;
          color: var(--text-dark);
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--primary);
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after,
        .nav-links a.active-nav::after {
          width: 100%;
        }

        /* Dark mode toggle button */
        .theme-toggle {
          background: var(--light);
          border: 2px solid var(--primary);
          width: 50px;
          height: 50px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .theme-toggle:hover {
          transform: scale(1.1);
          box-shadow: 0 0 15px rgba(37, 99, 235, 0.3);
        }

        .hamburger {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 0.5rem;
        }

        .hamburger span {
          width: 25px;
          height: 3px;
          background: var(--text-dark);
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        /* HERO SECTION */
        .hero {
          margin-top: 80px;
          min-height: calc(100vh - 80px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
          background-attachment: fixed;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: radial-gradient(circle at 20% 50%, rgba(37, 99, 235, 0.1) 0%, transparent 50%),
                      radial-gradient(circle at 80% 80%, rgba(14, 165, 233, 0.1) 0%, transparent 50%);
          z-index: -1;
        }

        .hero-content {
          text-align: center;
          max-width: 800px;
          animation: fadeInUp 1s ease;
          z-index: 1;
        }

        .hero h1 {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.2;
          animation: fadeInUp 1s ease 0.2s both;
        }

        .hero p {
          font-size: 1.25rem;
          color: #64748b;
          margin-bottom: 2rem;
          animation: fadeInUp 1s ease 0.4s both;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          animation: bounce 2s infinite;
        }

        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInUp 1s ease 0.6s both;
        }

        .btn {
          padding: 0.75rem 2rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          position: relative;
          overflow: hidden;
        }

        .btn::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: rgba(255, 255, 255, 0.2);
          transition: left 0.4s ease;
          z-index: -1;
        }

        .btn:hover::before {
          left: 100%;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
        }

        .btn-primary:hover {
          background: #1d4ed8;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(37, 99, 235, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: var(--primary);
          border: 2px solid var(--primary);
        }

        .btn-secondary:hover {
          background: var(--primary);
          color: white;
          transform: translateY(-2px);
        }

        /* SECTION STYLES */
        .section {
          padding: 5rem 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: var(--secondary);
          animation: fadeInUp 0.8s ease;
        }

        .section-subtitle {
          font-size: 1.1rem;
          color: #64748b;
          margin-bottom: 3rem;
          max-width: 600px;
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        /* ABOUT SECTION */
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
        }

        .about-text {
          animation: fadeInLeft 0.8s ease;
        }

        .about-text p {
          margin-bottom: 1rem;
          color: #475569;
          line-height: 1.8;
        }

        .about-image {
          width: 100%;
          height: 400px;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.2rem;
          font-weight: 600;
          animation: fadeInRight 0.8s ease;
          position: relative;
          overflow: hidden;
        }

        .about-image::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
          animation: shine 3s infinite;
        }

        /* statistics section styles */
        .stats-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
          margin: 3rem 0;
          padding: 2rem;
          background: var(--light);
          border-radius: 12px;
          animation: fadeInUp 0.8s ease;
        }

        .stat-item {
          text-align: center;
          padding: 1.5rem;
          border-radius: 8px;
          background: white;
          transition: all 0.3s ease;
          animation: scaleUp 0.6s ease backwards;
        }

        .stat-item:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(37, 99, 235, 0.15);
        }

        .counter {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--primary);
          display: block;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.95rem;
          color: #64748b;
          font-weight: 600;
        }

        /* SKILLS SECTION */
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1.5rem;
        }

        .skill-card {
          background: var(--light);
          padding: 1.5rem;
          border-radius: 12px;
          text-align: center;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          position: relative;
          animation: fadeInUp 0.6s ease;
        }

        .skill-card.stagger-item {
          animation: scaleUp 0.6s ease backwards;
        }

        .skill-card:hover {
          border-color: var(--primary);
          transform: translateY(-8px) scale(1.05);
          background: white;
          box-shadow: 0 12px 24px rgba(37, 99, 235, 0.15);
        }

        .skill-card h3 {
          font-size: 1.1rem;
          color: var(--primary);
          margin-bottom: 0.5rem;
        }

        .skill-card p {
          font-size: 0.9rem;
          color: #64748b;
        }

        .skill-card::before {
          content: '';
          position: absolute;
          inset: -2px;
          background: linear-gradient(45deg, var(--primary), var(--accent));
          border-radius: 12px;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .skill-card:hover::before {
          opacity: 0.1;
        }

        /* certifications section styles */
        .certifications-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .cert-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          border-left: 4px solid var(--primary);
          transition: all 0.3s ease;
          animation: fadeInUp 0.6s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
        }

        .cert-card.stagger-item {
          animation: slideInLeft 0.6s ease backwards;
        }

        .cert-card:hover {
          transform: translateX(8px);
          box-shadow: 0 12px 24px rgba(37, 99, 235, 0.15);
        }

        .cert-card h3 {
          color: var(--primary);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        .cert-card p {
          color: #64748b;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }

        .cert-date {
          color: var(--accent);
          font-weight: 600;
          font-size: 0.85rem;
        }

        /* testimonials section styles */
        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .testimonial-card {
          background: var(--light);
          padding: 2rem;
          border-radius: 12px;
          position: relative;
          transition: all 0.3s ease;
          animation: fadeInUp 0.6s ease;
          border: 1px solid var(--border);
        }

        .testimonial-card.stagger-item {
          animation: flipIn 0.6s ease backwards;
        }

        .testimonial-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 24px rgba(37, 99, 235, 0.15);
          border-color: var(--primary);
        }

        .stars {
          color: #fbbf24;
          font-size: 1rem;
          margin-bottom: 1rem;
          letter-spacing: 2px;
        }

        .testimonial-text {
          color: #475569;
          margin-bottom: 1rem;
          font-style: italic;
          line-height: 1.8;
        }

        .testimonial-author {
          font-weight: 600;
          color: var(--primary);
          font-size: 0.95rem;
        }

        .testimonial-role {
          color: #64748b;
          font-size: 0.85rem;
        }

        /* PROJECTS SECTION */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .project-card {
          background: white;
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          transition: all 0.4s ease;
          animation: fadeInUp 0.6s ease;
        }

        .project-card.stagger-item {
          animation: fadeInUp 0.6s ease backwards;
        }

        .project-card:hover {
          box-shadow: 0 20px 40px rgba(37, 99, 235, 0.15);
          transform: translateY(-8px);
          border-color: var(--primary);
        }

        .project-image {
          width: 100%;
          height: 250px;
          background: linear-gradient(135deg, var(--primary), var(--accent));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1rem;
          position: relative;
          overflow: hidden;
        }

        .project-image::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.2) 50%, transparent 70%);
          animation: shimmer 3s infinite;
        }

        .project-content {
          padding: 1.5rem;
          animation: fadeInUp 0.6s ease 0.1s both;
        }

        .project-content h3 {
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
          color: var(--secondary);
        }

        .project-content p {
          color: #64748b;
          margin-bottom: 1rem;
          line-height: 1.6;
        }

        .tech-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-tag {
          display: inline-block;
          background: var(--light);
          color: var(--primary);
          padding: 0.4rem 0.8rem;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .tech-tag:hover {
          background: var(--primary);
          color: white;
          transform: scale(1.05);
        }

        /* CONTACT SECTION */
        .contact-container {
          max-width: 600px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease;
        }

        .form-group {
          margin-bottom: 1.5rem;
          animation: fadeInUp 0.6s ease;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: var(--secondary);
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 0.75rem;
          border: 2px solid var(--border);
          border-radius: 8px;
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s ease;
          background: white;
          color: var(--text-dark);
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1);
          transform: translateY(-2px);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 150px;
        }

        /* FOOTER */
        footer {
          background: var(--secondary);
          color: var(--text-light);
          padding: 2rem;
          text-align: center;
          animation: fadeInUp 0.8s ease;
          transition: all 0.3s ease;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 1.5rem;
          margin-bottom: 1rem;
        }

        .social-links a {
          color: var(--text-light);
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          position: relative;
          display: inline-block;
        }

        .social-links a::before {
          content: '';
          position: absolute;
          bottom: -3px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent);
          transition: width 0.3s ease;
        }

        .social-links a:hover {
          color: var(--accent);
          transform: translateY(-2px);
        }

        .social-links a:hover::before {
          width: 100%;
        }

        /* ANIMATIONS */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes scaleUp {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes flipIn {
          from {
            opacity: 0;
            transform: rotateY(90deg);
          }
          to {
            opacity: 1;
            transform: rotateY(0);
          }
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateX(-50%) translateY(0);
          }
          50% {
            transform: translateX(-50%) translateY(-10px);
          }
        }

        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }

        /* Added new beautiful animations */
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        @keyframes floatSlow {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-15px);
          }
        }

        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(59, 130, 246, 0.6);
          }
        }

        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes text-glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(59, 130, 246, 0.5);
          }
          50% {
            text-shadow: 0 0 20px rgba(59, 130, 246, 0.8), 0 0 30px rgba(59, 130, 246, 0.5);
          }
        }

        @keyframes spin-slow {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          25% {
            transform: translate(20px, -50px) scale(1.1);
          }
          50% {
            transform: translate(-20px, 20px) scale(0.9);
          }
          75% {
            transform: translate(50px, 50px) scale(1.05);
          }
        }

        @keyframes typewriter {
          from {
            width: 0;
          }
          to {
            width: 100%;
          }
        }

        @keyframes blink-cursor {
          0%, 49% {
            border-right-color: rgba(59, 130, 246, 0.75);
          }
          50%, 100% {
            border-right-color: transparent;
          }
        }

        @keyframes rainbow-text {
          0% { color: #3b82f6; }
          25% { color: #8b5cf6; }
          50% { color: #ec4899; }
          75% { color: #f59e0b; }
          100% { color: #3b82f6; }
        }

        @keyframes slide-up-fade {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rotate-in {
          from {
            opacity: 0;
            transform: rotate(-10deg) scale(0.9);
          }
          to {
            opacity: 1;
            transform: rotate(0) scale(1);
          }
        }

        @keyframes line-draw {
          from {
            stroke-dashoffset: 1000;
          }
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes float-particles {
          0% {
            transform: translateY(100vh) translateX(0) rotateZ(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(100px) rotateZ(360deg);
            opacity: 0;
          }
        }

        .scroll-animate {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .scroll-animate.visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* Added animation utility classes for beautiful effects */
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-float-slow {
          animation: floatSlow 8s ease-in-out infinite;
        }

        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        .animate-gradient-shift {
          background-size: 200% 200%;
          animation: gradient-shift 8s ease infinite;
        }

        .animate-text-glow {
          animation: text-glow 2s ease-in-out infinite;
        }

        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-typewriter {
          animation: typewriter 3.5s steps(40, end);
          white-space: nowrap;
          overflow: hidden;
          border-right: 3px solid rgba(59, 130, 246, 0.75);
          animation: typewriter 3.5s steps(40, end), blink-cursor 0.75s step-end infinite;
        }

        .animate-rainbow-text {
          animation: rainbow-text 4s ease-in-out infinite;
          font-weight: 600;
        }

        .animate-slide-up-fade {
          animation: slide-up-fade 0.6s ease-out;
        }

        .animate-rotate-in {
          animation: rotate-in 0.6s ease-out;
        }

        /* Enhanced card animations with hover effects */
        .project-card {
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transition: left 0.5s ease;
        }

        .project-card:hover::before {
          left: 100%;
        }

        .project-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.2);
        }

        /* Skill card improvements */
        .skill-card {
          position: relative;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .skill-card:hover {
          transform: translateY(-10px) scale(1.05);
          box-shadow: 0 15px 35px rgba(59, 130, 246, 0.3);
        }

        .skill-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(135deg, transparent, rgba(59, 130, 246, 0.1), transparent);
          transform: translateX(-100%);
          transition: transform 0.6s ease;
        }

        .skill-card:hover::after {
          transform: translateX(100%);
        }

        /* Button animations */
        button {
          position: relative;
          overflow: hidden;
        }

        button::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          background: rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        button:hover::before {
          width: 300px;
          height: 300px;
        }

        /* Text reveal animation for hero section */
        .hero-title {
          overflow: hidden;
        }

        .hero-title span {
          display: inline-block;
          animation: slide-up-fade 0.8s ease-out forwards;
        }

        .hero-title span:nth-child(1) { animation-delay: 0.1s; }
        .hero-title span:nth-child(2) { animation-delay: 0.2s; }
        .hero-title span:nth-child(3) { animation-delay: 0.3s; }

        /* MOBILE RESPONSIVE */
        @media (max-width: 768px) {
          nav {
            padding: 1rem;
          }

          .nav-links {
            display: none;
            position: fixed;
            top: 60px;
            left: 0;
            right: 0;
            flex-direction: column;
            background: white;
            padding: 1rem;
            gap: 0;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            animation: slideDown 0.3s ease;
          }

          .nav-links.active {
            display: flex;
          }

          .nav-links a {
            padding: 0.75rem;
            display: block;
          }

          .hamburger {
            display: flex;
          }

          .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(8px, 8px);
          }

          .hamburger.active span:nth-child(2) {
            opacity: 0;
          }

          .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -7px);
          }

          .hero h1 {
            font-size: 2.5rem;
          }

          .hero p {
            font-size: 1rem;
          }

          .scroll-indicator {
            display: none;
          }

          .about-content {
            grid-template-columns: 1fr;
          }

          .section-title {
            font-size: 2rem;
          }

          .skills-grid {
            grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          }

          .projects-grid {
            grid-template-columns: 1fr;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }

          .stats-container {
            grid-template-columns: repeat(2, 1fr);
          }

          .certifications-grid {
            grid-template-columns: 1fr;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/*NAVIGATION */}
      <nav>
        <div className="nav-brand">Portfolio</div>
        <ul className="nav-links" id="navLinks">
          <li>
            <a href="#home">Home</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#certifications">Certifications</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        {/* Dark mode toggle button */}
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)} title="Toggle dark mode">
          {darkMode ? "☀️" : "🌙"}
        </button>
        <div className="hamburger" id="hamburger">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1 className="hero-title">
            <span>Welcome</span> <span>to</span> <span>My</span> <span>Portfolio</span>
          </h1>
          <p>A passionate second-year Web Development student building beautiful and functional digital experiences</p>
          <div className="cta-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Work
            </a>
            <a href="#contact" className="btn btn-secondary">
              Get In Touch
            </a>
          </div>
          <div className="scroll-indicator">↓</div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section scroll-animate" id="about">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Turning ideas into interactive web experiences</p>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hi! I'm a second-year Web Development student with a passion for creating clean, user-friendly websites
              and applications. I love solving problems through code and constantly learning new technologies.
            </p>
            <p>
              My journey in web development started with a curiosity about how websites work, and it has evolved into a
              genuine passion for building digital solutions. I believe in writing clean, maintainable code and creating
              interfaces that users love.
            </p>
            <p>
              When I'm not coding, you can find me exploring new design trends, contributing to open-source projects, or
              building side projects to expand my skillset.
            </p>
          </div>
          <div className="about-image animate-float">📸 Your Photo Here</div>
        </div>

        {/* statistics section */}
        <div className="stats-container">
          <div className="stat-item">
            <span className="counter" data-target="15">
              0
            </span>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <span className="counter" data-target="50">
              0
            </span>
            <div className="stat-label">Clients Satisfied</div>
          </div>
          <div className="stat-item">
            <span className="counter" data-target="1000">
              0
            </span>
            <div className="stat-label">Hours of Code</div>
          </div>
          <div className="stat-item">
            <span className="counter" data-target="11">
              0
            </span>
            <div className="stat-label">Technologies</div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="section scroll-animate" id="skills">
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">Technologies I work with</p>
        <div className="skills-grid">
          <div className="skill-card stagger-item">
            <h3>HTML</h3>
            <p>Semantic markup</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>CSS</h3>
            <p>Responsive design</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>JavaScript</h3>
            <p>Interactive features</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>SASS</h3>
            <p>Advanced styling</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>Python</h3>
            <p>Backend logic</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>PHP</h3>
            <p>Server-side dev</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>MySQL</h3>
            <p>Database design</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>Flask</h3>
            <p>Python framework</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>Django</h3>
            <p>Full-stack dev</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>GitHub</h3>
            <p>Version control</p>
          </div>
          <div className="skill-card stagger-item">
            <h3>Figma</h3>
            <p>UI/UX Design</p>
          </div>
        </div>
      </section>

      {/* certifications section */}
      <section className="section scroll-animate" id="certifications">
        <h2 className="section-title">Certifications & Education</h2>
        <p className="section-subtitle">Professional qualifications and achievements</p>
        <div className="certifications-grid">
          <div className="cert-card stagger-item">
            <h3>Web Development Diploma</h3>
            <p>Year 2 Student</p>
            <p>Focused on full-stack web development with modern frameworks and best practices</p>
            <div className="cert-date">2024 - Present</div>
          </div>
          <div className="cert-card stagger-item">
            <h3>JavaScript Fundamentals</h3>
            <p>Professional Certification</p>
            <p>Advanced concepts including async/await, closures, and design patterns</p>
            <div className="cert-date">2024</div>
          </div>
          <div className="cert-card stagger-item">
            <h3>Responsive Web Design</h3>
            <p>Specialized Training</p>
            <p>Mobile-first approach, CSS Grid, Flexbox, and media queries mastery</p>
            <div className="cert-date">2024</div>
          </div>
          <div className="cert-card stagger-item">
            <h3>Backend Development</h3>
            <p>Framework Training</p>
            <p>Python, Django, Flask, MySQL database design and REST APIs</p>
            <div className="cert-date">2024</div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="section scroll-animate" id="projects">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Some of my best work</p>
        <div className="projects-grid">
          <div className="project-card stagger-item">
            <div className="project-image">🎨 Project 1</div>
            <div className="project-content">
              <h3>E-commerce Website</h3>
              <p>
                A fully functional e-commerce platform with product listings, shopping cart, and checkout functionality.
              </p>
              <div className="tech-tags">
                <span className="tech-tag">HTML</span>
                <span className="tech-tag">CSS</span>
                <span className="tech-tag">JavaScript</span>
              </div>
            </div>
          </div>

          <div className="project-card stagger-item">
            <div className="project-image">📱 Project 2</div>
            <div className="project-content">
              <h3>Task Management App</h3>
              <p>A React-based task management application with real-time updates and local storage persistence.</p>
              <div className="tech-tags">
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">React</span>
                <span className="tech-tag">CSS</span>
              </div>
            </div>
          </div>

          <div className="project-card stagger-item">
            <div className="project-image">🔗 Project 3</div>
            <div className="project-content">
              <h3>Django Blog Platform</h3>
              <p>
                A full-featured blogging platform built with Django featuring user authentication and comment system.
              </p>
              <div className="tech-tags">
                <span className="tech-tag">Django</span>
                <span className="tech-tag">Python</span>
                <span className="tech-tag">MySQL</span>
              </div>
            </div>
          </div>

          <div className="project-card stagger-item">
            <div className="project-image">🎬 Project 4</div>
            <div className="project-content">
              <h3>Weather Dashboard</h3>
              <p>A responsive weather application that fetches real-time data and displays forecasts beautifully.</p>
              <div className="tech-tags">
                <span className="tech-tag">JavaScript</span>
                <span className="tech-tag">API</span>
                <span className="tech-tag">CSS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* testimonials section */}
      <section className="section scroll-animate" id="testimonials">
        <h2 className="section-title">Testimonials</h2>
        <p className="section-subtitle">What people say about my work</p>
        <div className="testimonials-grid">
          <div className="testimonial-card stagger-item">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">
              "Amazing work! The website was delivered on time and exceeded all expectations. Highly recommended!"
            </p>
            <div className="testimonial-author">John Smith</div>
            <div className="testimonial-role">Business Owner</div>
          </div>

          <div className="testimonial-card stagger-item">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">
              "Excellent developer with great attention to detail. The code quality and responsiveness are top-notch."
            </p>
            <div className="testimonial-author">Sarah Johnson</div>
            <div className="testimonial-role">Project Manager</div>
          </div>

          <div className="testimonial-card stagger-item">
            <div className="stars">★★★★★</div>
            <p className="testimonial-text">
              "Very professional and communicative. They understood our requirements perfectly and delivered exceptional
              results."
            </p>
            <div className="testimonial-author">Mike Chen</div>
            <div className="testimonial-role">Product Director</div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section scroll-animate" id="contact">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's work together</p>
        <div className="contact-container">
          <form id="contactForm">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div className="social-links">
            <a href="#" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              Twitter
            </a>
          </div>
          <p>&copy; 2025 Your Name. All rights reserved.</p>
        </div>
      </footer>
    </>
  )
}
