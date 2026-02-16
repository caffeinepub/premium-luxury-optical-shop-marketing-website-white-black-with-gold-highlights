import { Card, CardContent } from '@/components/ui/card';
import { Award, TrendingUp, DollarSign } from 'lucide-react';

const highlights = [
  {
    icon: Award,
    title: 'Premium Quality Frames',
    description: 'Handpicked materials for durability and comfort'
  },
  {
    icon: TrendingUp,
    title: 'Latest Trending Designs',
    description: 'Stay ahead with fashion-forward styles'
  },
  {
    icon: DollarSign,
    title: 'Affordable Luxury',
    description: 'Premium eyewear at accessible prices'
  }
];

export function AboutSection() {
  return (
    <section className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Our <span className="text-gold">Shop</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We provide high-quality, stylish, and durable eyewear that transforms how you see the world. 
            Our shop offers the latest fashion frames, branded sunglasses, computer glasses, and prescription lenses. 
            We combine <span className="font-semibold text-gold">fashion</span> + <span className="font-semibold text-gold">comfort</span> + <span className="font-semibold text-gold">clear vision</span> to deliver an unparalleled eyewear experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {highlights.map((highlight, index) => (
            <Card
              key={index}
              className="glass-effect hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-gold/20 group"
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                  <highlight.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                  {highlight.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {highlight.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
