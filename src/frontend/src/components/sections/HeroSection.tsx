export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-black">
      <img
        src="/assets/generated/hero-photo-1.dim_900x1200.webp"
        alt="Professional portrait in formal attire"
        className="w-full h-full object-contain"
        loading="eager"
      />
    </section>
  );
}
