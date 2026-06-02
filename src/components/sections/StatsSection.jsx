'use client'

import { motion } from 'framer-motion'
import { Users, Trophy, Calendar, Award } from 'lucide-react'

/**
 * Stats Section Component
 * Display key statistics
 * @param {Object} props - Component props
 * @param {Array} props.stats - Array of stat objects
 */
export default function StatsSection({ stats }) {
  const iconMap = {
    users: Users,
    trophy: Trophy,
    calendar: Calendar,
    award: Award,
  }

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon] || Award
            return (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-primary-foreground/10">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-sm sm:text-base opacity-90">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
