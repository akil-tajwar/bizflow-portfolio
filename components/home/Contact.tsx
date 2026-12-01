'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { sendEmail } from '@/app/(home)/actions'
import { Reveal, SectionHeader } from './ui'

const services = [
  'ERPNext Implementation',
  'Tableau Business Intelligence',
  'AI Agent Development',
  'Custom App Development',
  'Other',
]

const details = [
  { icon: <Phone size={18} />, label: 'Call Us', value: '+880 1919-216460' },
  { icon: <Mail size={18} />, label: 'Email Us', value: 'hello@bizflow.dev' },
  { icon: <Clock size={18} />, label: 'Business Hours', value: 'Sun–Thu, 9:00 AM–5:00 PM' },
  {
    icon: <MapPin size={18} />,
    label: 'Our Office',
    value: '299, Chandanpura, Chittagong, Bangladesh',
  },
]

const fieldClass =
  'peer w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-500 focus:bg-blue-500/[0.06] focus:shadow-[0_0_0_4px_rgba(37,99,235,0.15)]'
const labelClass =
  'mb-2 block font-code text-[11px] uppercase tracking-[0.2em] text-slate-400'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('') // Clear error when user types
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    // Create FormData object for the server action
    const formDataObj = new FormData()
    formDataObj.append('name', formData.name)
    formDataObj.append('email', formData.email)
    formDataObj.append('service', formData.service)
    formDataObj.append('message', formData.message)

    try {
      const result = await sendEmail(formDataObj)
      if (result.success) {
        setSubmitted(true)
        setFormData({ name: '', email: '', service: '', message: '' })
        setTimeout(() => setSubmitted(false), 4000)
      } else {
        setError(result.error || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again later.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="relative py-24 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <SectionHeader
              index="05"
              tag="Get In Touch"
              title="Ready to Transform Your Business?"
              description="Get in touch with our experts to discuss how we can help streamline your operations and boost your productivity."
              align="left"
            />
            <div className="-mt-6 space-y-5">
              {details.map((item, i) => (
                <Reveal key={item.label} delay={i * 0.08} x={-30} y={0}>
                  <div className="group flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30 transition-all duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-[0_0_24px_rgba(37,99,235,0.8)]">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-code text-[11px] uppercase tracking-[0.2em] text-slate-500">
                        {item.label}
                      </div>
                      <div className="font-sora text-sm font-medium text-white">
                        {item.value}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal x={50} y={0}>
            <div className="relative rounded-3xl border border-white/10 bg-[#0a0f1e]/70 p-6 shadow-[0_0_80px_-20px_rgba(37,99,235,0.5)] backdrop-blur-xl sm:p-9">
              <div className="mb-6 flex items-center gap-2 font-code text-xs text-slate-500">
                <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
                <span className="ml-3">new-message.tsx</span>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="ok"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex min-h-[380px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                      className="mb-5 text-emerald-400"
                    >
                      <CheckCircle2 size={64} />
                    </motion.div>
                    <h3 className="mb-2 font-sora text-2xl font-bold text-white">
                      Message Sent!
                    </h3>
                    <p className="text-sm text-slate-400">
                      We&#39;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="bf-name" className={labelClass}>
                          Your Name
                        </label>
                        <input
                          id="bf-name"
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                          className={fieldClass}
                        />
                      </div>
                      <div>
                        <label htmlFor="bf-email" className={labelClass}>
                          Your Email
                        </label>
                        <input
                          id="bf-email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@company.com"
                          className={fieldClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="bf-service" className={labelClass}>
                        Select Service
                      </label>
                      <select
                        id="bf-service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className={`${fieldClass} appearance-none`}
                      >
                        <option value="" className="bg-[#0a0f1e]">
                          -- Select a service --
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s} className="bg-[#0a0f1e]">
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="bf-message" className={labelClass}>
                        Tell Us About Your Project
                      </label>
                      <textarea
                        id="bf-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        placeholder="Describe your project or requirements..."
                        className={`${fieldClass} resize-none`}
                      />
                    </div>

                    {error && (
                      <motion.p
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        role="alert"
                        className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                      >
                        {error}
                      </motion.p>
                    )}

                    <button
                      type="submit"
                      disabled={isLoading}
                      className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-blue-600 py-4 font-sora text-sm font-bold text-white shadow-[0_0_40px_-8px_rgba(37,99,235,1)] transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isLoading ? (
                        <>
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send
                            size={16}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                          />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
