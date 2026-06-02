'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Clock, Users, Video, CheckCircle } from 'lucide-react'
import * as LucideIcons from 'lucide-react'

/**
 * Courses Section Component
 * Display available courses
 * @param {Object} props - Component props
 * @param {Array} props.courses - Array of course objects
 */
export default function CoursesSection({ courses }) {
  return (
    <section id="courses" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Our Courses</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive training programs designed to help you achieve your goals
          </p>
        </motion.div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => {
            // Get icon dynamically
            const IconName = course.icon.split('-').map(word => 
              word.charAt(0).toUpperCase() + word.slice(1)
            ).join('')
            const Icon = LucideIcons[IconName] || LucideIcons.BookOpen

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="h-14 w-14 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-7 w-7 text-primary" />
                      </div>
                      <Badge variant="secondary">{course.level}</Badge>
                    </div>
                    <CardTitle className="text-2xl mb-2">{course.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{course.description}</p>
                    
                    {/* Course Info */}
                    <div className="space-y-2 pt-4 border-t">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 mr-2" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Video className="h-4 w-4 mr-2" />
                        <span>{course.format}</span>
                      </div>
                    </div>

                    {/* Features */}
                    <div className="space-y-2 pt-4 border-t">
                      <p className="font-semibold text-sm">Key Features:</p>
                      <ul className="space-y-1">
                        {course.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-start text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 mr-2 text-primary flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button className="w-full" variant="outline">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
