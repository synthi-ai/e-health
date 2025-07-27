'use client'

import { Button } from '@/components/ui/button'
import { ScrollReveal } from '@/components/animations/ScrollReveal'

export const CTASection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 border border-white rounded-full" />
        <div className="absolute top-20 right-20 w-24 h-24 border border-white rounded-full" />
        <div className="absolute bottom-10 left-1/4 w-40 h-40 border border-white rounded-full" />
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <ScrollReveal>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            Ready to Transform Healthcare?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto leading-relaxed">
            Join us in revolutionizing healthcare from space to earth with cutting-edge 
            technology and personalized care solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button 
              variant="secondary" 
              size="lg"
              className="bg-white text-blue-600 hover:bg-blue-50 hover:scale-105 transition-all duration-300 h-12 px-8 text-base"
            >
              Get Started
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 h-12 px-8 text-base"
            >
              Contact Us
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}