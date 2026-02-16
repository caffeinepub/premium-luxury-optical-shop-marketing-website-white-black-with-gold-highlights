import { Card, CardContent } from '@/components/ui/card';

const shapes = [
  {
    name: 'Round Frames',
    description: 'Perfect for bold personalities with a vintage charm',
    image: '/assets/generated/shape-round.dim_600x400.png',
    alt: 'Round frame glasses with vintage charm'
  },
  {
    name: 'Square Frames',
    description: 'Classic and professional look for modern achievers',
    image: '/assets/generated/shape-square.dim_600x400.png',
    alt: 'Square frame glasses with classic professional look'
  },
  {
    name: 'Rectangle Frames',
    description: 'Sleek and sophisticated for the contemporary style',
    image: '/assets/generated/shape-rectangle.dim_600x400.png',
    alt: 'Rectangle frame glasses with sleek sophisticated design'
  },
  {
    name: 'Aviator',
    description: 'Timeless icon for adventurous spirits',
    image: '/assets/generated/shape-aviator.dim_600x400.png',
    alt: 'Aviator style glasses with timeless iconic design'
  },
  {
    name: 'Cat-Eye',
    description: 'Elegant and feminine with retro glamour',
    image: '/assets/generated/shape-cateye.dim_600x400.png',
    alt: 'Cat-eye frame glasses with elegant retro glamour'
  },
  {
    name: 'Oval',
    description: 'Soft and versatile for balanced features',
    image: '/assets/generated/shape-oval.dim_600x400.png',
    alt: 'Oval frame glasses with soft versatile design'
  },
  {
    name: 'Rimless',
    description: 'Minimalist elegance for subtle sophistication',
    image: '/assets/generated/shape-rimless.dim_600x400.png',
    alt: 'Rimless glasses with minimalist elegant design'
  },
  {
    name: 'Full Rim',
    description: 'Bold statement with maximum durability',
    image: '/assets/generated/shape-fullrim.dim_600x400.png',
    alt: 'Full rim glasses with bold durable design'
  },
  {
    name: 'Half Rim',
    description: 'Perfect balance of style and lightness',
    image: '/assets/generated/shape-halfrim.dim_600x400.png',
    alt: 'Half rim glasses with balanced lightweight design'
  },
  {
    name: 'Oversized Frames',
    description: 'Make a dramatic fashion statement',
    image: '/assets/generated/shape-oversized.dim_600x400.png',
    alt: 'Oversized frame glasses with dramatic fashion statement'
  }
];

export function ShapesSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Glasses <span className="text-gold">Shapes</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            Discover the perfect frame shape that complements your unique style and face structure
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {shapes.map((shape, index) => (
            <Card
              key={index}
              className="glass-effect hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-gold/10 group cursor-pointer"
            >
              <CardContent className="p-6 text-center">
                <div className="relative w-full aspect-[3/2] mb-4 overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-900">
                  <img
                    src={shape.image}
                    alt={shape.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 glass-shine"
                  />
                </div>
                <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                  {shape.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {shape.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
