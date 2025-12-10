"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronDown, Instagram, Facebook, Youtube, Twitter } from "lucide-react"
import Link from "next/link"

interface FAQ {
  _id: string
  question: string
  answer: string
}

interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [faqs, setFaqs] = useState<FAQ[]>([])
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await fetch("/api/faq")
        if (response.ok) {
          const data = await response.json()
          setFaqs(data)
        }
      } catch (error) {
        console.error("Failed to fetch FAQs:", error)
      }
    }
    fetchFaqs()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await fetch("/api/contact-us", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      if (response.ok) {
        setSubmitMessage("Thank you for your message! We'll get back to you soon.")
        setFormData({ name: "", email: "", subject: "", message: "" })
        setTimeout(() => setSubmitMessage(""), 3000)
      } else {
        setSubmitMessage("Failed to send message. Please try again.")
      }
    } catch (error) {
      setSubmitMessage("Error sending message. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="bg-white">
      {/* Black Header */}
      <section className="bg-gradient-to-r from-[#FF416C] to-[#0072FF] py-20 px-4 text-center">
        <h1 className="text-5xl font-bold text-white">Get In Touch</h1>
      </section>

      {/* Question Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-8">Have a question?</h2>
          <p className="text-lg text-gray-100 mb-8 leading-relaxed">
            Send an email to{" "}
            <a href="mailto:hello@teacherstefano.com" className="text-blue-500 font-medium hover:underline">
              hello@teacherstefano.com
            </a>{" "}
            or use the contact form below for assistance. Visit our FAQ section for quick answers.
          </p>
          <a
            href="#faq"
            className="inline-block px-8 py-3 bg-gradient-to-r from-[#FF416C] to-[#0072FF] text-white font-medium rounded-full hover:bg-green-600 transition"
          >
            CLICK HERE FOR SUPPORT
          </a>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">Contact us directly</h2>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-black font-semibold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-black rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none transition"
                    placeholder="Full Name"
                  />
                </div>

                <div>
                  <label className="block text-black font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 text-black rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none transition"
                    placeholder="Email"
                  />
                </div>
              </div>

              <div>
                <label className="block text-black font-semibold mb-2">Subject</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 text-black rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none transition"
                  placeholder="Subject"
                />
              </div>

              <div>
                <label className="block text-black font-semibold mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-50 text-black rounded-lg border border-gray-300 focus:border-green-500 focus:outline-none transition resize-none"
                  placeholder="Message"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-8 py-4 text-lg font-bold text-white bg-gradient-to-r from-[#FF416C] to-[#0072FF] rounded-full transition duration-300 disabled:opacity-50"
              >
                {loading ? "SENDING..." : "SEND MESSAGE"}
              </button>
              {submitMessage && <p className="text-center text-green-600 font-semibold">{submitMessage}</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Teacher Intro Card */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900 border-2 border-gray-300 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <h3 className="text-3xl font-bold text-white mb-4">HI, I'M BullDOGMAT!</h3>
              <p className="text-gray-100 leading-relaxed text-md">
                Hi, I'm BullDOGMAT! I help people improve their health with personalised nutrition and lifestyle
                guidance. From weight management and gut health to hormonal balance, diabetes care, and overall
                wellbeing, my science-based programs support your unique goals and create lasting, sustainable results.
              </p>
            </div>
            <div className="flex-shrink-0">
              <img src="/BulldogmatHero.jpg" alt="BullDOGMAT" className="w-64 h-64 object-cover rounded-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-gray-900 py-16 px-4">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-4xl font-bold text-white mb-3">Subscribe to the newsletter!</h3>
            <p className="text-gray-100 leading-relaxed font-medium">
              If you subscribe to the newsletter, I will send you videos, blog articles, podcast episodes, and future
              live events every Sunday!
            </p>
          </div>
          <Link href={"/"}>
          <button className="flex-shrink-0 px-8 py-3 bg-gradient-to-r from-[#FF416C] to-[#0072FF] font-bold rounded-full hover:bg-green-600 transition whitespace-nowrap cursor-pointer">
            SUBSCRIBE NOW
          </button>
          </Link>
        </div>
      </section>

      {/* Podcast Platforms */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-black mb-2">
            Follow BullDOGMAT{" "}
            <span className="text-4xl font-bold bg-gradient-to-r from-[#FF416C] to-[#0072FF] bg-clip-text text-transparent">
              {" "}
              Across All Platforms
            </span>
          </h2>
          <div className="flex justify-center gap-8 mt-12 flex-wrap">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-300">
              <Instagram className="w-6 h-6 text-[#E1306C]" strokeWidth={1.5} />
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-300">
              <Facebook className="w-6 h-6 text-[#1877F2]" strokeWidth={1.5} />
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-300">
              <Youtube className="w-6 h-6 text-[#FF0000]" strokeWidth={1.5} />
            </div>
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-gray-300">
              <Twitter className="w-6 h-6 text-[#1DA1F2]" strokeWidth={1.5} />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-black mb-12 text-center">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqs.map((item) => (
              <div key={item._id} className="border-b border-gray-300 pb-4">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === item._id ? null : item._id)}
                  className="w-full flex items-center justify-between py-4 text-left hover:text-gray-900 transition"
                >
                  <span className="text-lg font-semibold text-gray-800">{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 transition transform ${expandedFaq === item._id ? "rotate-180" : ""}`}
                  />
                </button>
                {expandedFaq === item._id && <p className="text-gray-700 pb-4 leading-relaxed">{item.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
