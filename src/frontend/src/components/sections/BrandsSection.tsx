const brands = [
  'Ray-Ban',
  'Oakley',
  'Gucci',
  'Prada',
  'Fastrack',
  'Titan',
  'Vogue Eyewear'
];

export function BrandsSection() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Brands <span className="text-gold">Available</span>
          </h2>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
            We partner with world-renowned eyewear brands to bring you the finest quality
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6 max-w-7xl mx-auto">
          {brands.map((brand, index) => (
            <div
              key={index}
              className="glass-effect p-8 rounded-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-gold/10 group cursor-pointer flex items-center justify-center"
            >
              <span className="text-lg font-bold text-gray-800 dark:text-gray-200 group-hover:text-gold transition-colors duration-300 text-center">
                {brand}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
