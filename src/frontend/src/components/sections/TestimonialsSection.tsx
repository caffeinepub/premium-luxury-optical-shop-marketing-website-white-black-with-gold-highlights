import { Card, CardContent } from '@/components/ui/card';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Fashion Designer',
    content: 'Absolutely love my new frames! The quality is exceptional and the staff helped me find the perfect style. Best optical shop experience ever!',
    rating: 5
  },
  {
    name: 'Michael Chen',
    role: 'Software Engineer',
    content: 'The computer glasses have been a game-changer for my work. No more eye strain after long coding sessions. Highly recommend!',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Executive',
    content: 'Premium quality at affordable prices! The designer collection is stunning. I got compliments on my new sunglasses everywhere I go.',
    rating: 5
  }
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Customer <span className="text-gold">Testimonials</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Hear what our satisfied customers have to say
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="glass-effect hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-gold/20 group relative overflow-hidden"
            >
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-gold/20 mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 mb-6 italic leading-relaxed">
                  "{testimonial.content}"
                </p>

                <div className="border-t border-gold/20 pt-4">
                  <p className="font-bold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
