'use client'

import { useEffect, useState } from 'react'
import { Star, Quote } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { fetchGoogleReviews, formatReviewDate, isGoogleReviewsEnabled } from '@/src/lib/googleReviews'

/**
 * Google Reviews Component
 * Displays Google reviews with fallback to mock data
 */
export default function GoogleReviews() {
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [isEnabled, setIsEnabled] = useState(false)

  useEffect(() => {
    setIsEnabled(isGoogleReviewsEnabled())
    
    async function loadReviews() {
      try {
        const data = await fetchGoogleReviews()
        setReviews(data.slice(0, 5)) // Show max 5 reviews
      } catch (error) {
        console.error('Error loading reviews:', error)
      } finally {
        setLoading(false)
      }
    }

    loadReviews()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-muted-foreground">Loading reviews...</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Status indicator */}
      {!isEnabled && (
        <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
          <p>
            <strong>Note:</strong> Showing sample reviews. To display real Google reviews, configure your API credentials in .env.local
          </p>
        </div>
      )}

      {/* Reviews Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={review.profile_photo_url} alt={review.author_name} />
                  <AvatarFallback>{review.author_name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="font-semibold">{review.author_name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {formatReviewDate(review.time)}
                    </span>
                  </div>
                </div>
              </div>
              <div className="mt-4 relative">
                <Quote className="absolute -top-2 -left-2 h-8 w-8 text-muted opacity-20" />
                <p className="text-sm text-muted-foreground leading-relaxed pl-6">
                  {review.text}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
