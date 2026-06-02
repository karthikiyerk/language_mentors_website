'use client'

import { MessageCircle } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * WhatsApp Float Button Component
 * Fixed floating button that opens WhatsApp chat
 * @param {Object} props - Component props
 * @param {string} props.phone - WhatsApp phone number (with country code)
 * @param {string} props.message - Default message to send
 */
export default function WhatsAppButton({ phone, message = 'Hi! I would like to know more about your courses.' }) {
  const whatsappUrl = `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-colors"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-7 w-7" />
      <motion.span
        className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
      />
    </motion.a>
  )
}
