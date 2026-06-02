'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { GraduationCap } from 'lucide-react'

/**
 * Faculty Section Component
 * Display faculty members
 * @param {Object} props - Component props
 * @param {Array} props.faculty - Array of faculty objects
 */
export default function FacultySection({ faculty }) {
  return (
    <section id="faculty" className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Meet Our Expert Faculty</h2>
          <p className="text-lg text-muted-foreground">
            Learn from industry-leading mentors with proven track records
          </p>
        </motion.div>

        {/* Faculty Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {faculty.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-6">
                  {/* Avatar */}
                  <div className="flex flex-col items-center text-center mb-4">
                    <Avatar className="h-32 w-32 mb-4 ring-4 ring-primary/10">
                      <AvatarImage src={member.image} alt={member.name} />
                      <AvatarFallback className="text-2xl">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                    <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                  </div>

                  {/* Bio */}
                  <p className="text-sm text-muted-foreground text-center mb-4">
                    {member.bio}
                  </p>

                  {/* Expertise */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold mb-2 text-center">Expertise:</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {member.expertise.map((skill, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Qualifications */}
                  <div className="pt-4 border-t">
                    <div className="flex items-start space-x-2">
                      <GraduationCap className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-muted-foreground">{member.qualifications}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
