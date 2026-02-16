import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Glasses, Sun, Monitor, Baby, Crown } from 'lucide-react';

const varieties = [
  {
    icon: Glasses,
    title: 'Prescription Glasses',
    description: 'Clear vision with stylish frames.',
    features: ['Custom lens options', 'Anti-glare coating', 'Lightweight materials'],
    image: '/assets/generated/variety-prescription.dim_1200x800.png',
    alt: 'Premium prescription glasses with stylish frames and custom lens options'
  },
  {
    icon: Sun,
    title: 'Sunglasses',
    description: 'UV protected | Stylish | Trendy',
    features: ['100% UV protection', 'Polarized lenses', 'Designer styles'],
    image: '/assets/generated/variety-sunglasses.dim_1200x800.png',
    alt: 'Stylish sunglasses with UV protection and polarized lenses'
  },
  {
    icon: Monitor,
    title: 'Computer Glasses',
    description: 'Blue light protection | Eye comfort',
    features: ['Blue light filtering', 'Reduce eye strain', 'All-day comfort'],
    image: '/assets/generated/variety-computer.dim_1200x800.png',
    alt: 'Computer glasses with blue light filtering for eye comfort'
  },
  {
    icon: Baby,
    title: 'Kids Collection',
    description: 'Cute, flexible & durable frames.',
    features: ['Flexible materials', 'Fun designs', 'Impact resistant'],
    image: '/assets/generated/variety-kids.dim_1200x800.png',
    alt: 'Colorful and durable kids glasses with flexible frames'
  },
  {
    icon: Crown,
    title: 'Premium Designer Collection',
    description: 'Luxury frames inspired by global brands.',
    features: ['Exclusive designs', 'Premium materials', 'Limited editions'],
    image: '/assets/generated/variety-designer.dim_1200x800.png',
    alt: 'Luxury designer glasses with premium materials and exclusive designs'
  }
];

export function VarietySection() {
  return (
    <section id="variety-section" className="py-20 bg-white dark:bg-black scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Variety of <span className="text-gold">Glasses</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Explore our comprehensive collection designed for every need and style
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {varieties.map((variety, index) => (
            <Card
              key={index}
              className="glass-effect hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-gold/20 group overflow-hidden"
            >
              <div className="relative w-full aspect-[3/2] overflow-hidden bg-gray-100 dark:bg-gray-900">
                <img
                  src={variety.image}
                  alt={variety.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardHeader className="text-center pb-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gold/10 mb-4 mx-auto group-hover:bg-gold/20 transition-colors duration-300 group-hover:scale-110 transform">
                  <variety.icon className="w-10 h-10 text-gold" />
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 dark:text-white">
                  {variety.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-700 dark:text-gray-300 font-medium mb-4">
                  {variety.description}
                </p>
                <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                  {variety.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
