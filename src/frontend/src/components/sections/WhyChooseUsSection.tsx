import { Card, CardContent } from '@/components/ui/card';
import { Eye, Sparkles, Heart, TrendingUp, Star } from 'lucide-react';

const reasons = [
  {
    icon: Eye,
    title: 'Advanced Eye Testing',
    description: 'State-of-the-art equipment for precise prescriptions'
  },
  {
    icon: Sparkles,
    title: 'Latest Frame Collection',
    description: 'Updated regularly with trending global styles'
  },
  {
    icon: Heart,
    title: 'Friendly Service',
    description: 'Expert guidance from our passionate team'
  },
  {
    icon: TrendingUp,
    title: 'Budget to Premium Range',
    description: 'Quality eyewear for every budget'
  },
  {
    icon: Star,
    title: '100% Customer Satisfaction',
    description: 'Your vision and style are our priority'
  }
];

export function WhyChooseUsSection() {
  return (
    <section className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose <span className="text-gold">Us</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Experience the difference with our commitment to excellence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {reasons.map((reason, index) => (
            <Card
              key={index}
              className="glass-effect hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-gold/20 group"
            >
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 mb-4 group-hover:bg-gold/20 transition-colors duration-300">
                  <reason.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                  {reason.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {reason.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
