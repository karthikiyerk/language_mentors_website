'use client'

import Navbar from '@/src/components/Navbar'
import Footer from '@/src/components/Footer'
import WhatsAppButton from '@/src/components/WhatsAppButton'
import HeroSection from '@/src/components/sections/HeroSection'
import StatsSection from '@/src/components/sections/StatsSection'
import AboutSection from '@/src/components/sections/AboutSection'
import CoursesSection from '@/src/components/sections/CoursesSection'
import ServicesSection from '@/src/components/sections/ServicesSection'
import FacultySection from '@/src/components/sections/FacultySection'
import TestimonialsSection from '@/src/components/sections/TestimonialsSection'
import FAQSection from '@/src/components/sections/FAQSection'
import ContactSection from '@/src/components/sections/ContactSection'
import { getContent } from '@/src/lib/content'

/**
 * Home Page Component
 * Main landing page with all sections
 */
export default function HomePage() {
  // Load all content from JSON
  const content = getContent()

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar content={content} />

      {/* Main Content */}
      <main>
        <HeroSection content={content.hero} />
        <StatsSection stats={content.stats} />
        <AboutSection content={content.about} />
        <CoursesSection courses={content.courses} />
        <ServicesSection services={content.services} />
        <FacultySection faculty={content.faculty} />
        <TestimonialsSection testimonials={content.testimonials} />
        <FAQSection faq={content.faq} />
        <ContactSection contact={content.contact} />
      </main>

      {/* Footer */}
      <Footer content={content} />

      {/* WhatsApp Float Button */}
      <WhatsAppButton phone={content.contact.whatsapp} />
    </div>
  )
}
