# Specification

## Summary
**Goal:** Make the app homepage display only a single full-screen image (no other sections, UI elements, or footer).

**Planned changes:**
- Update `LandingPage` to render only the hero image and remove all other homepage sections (About/Shapes/Variety/Brands/WhyChooseUs/Testimonials/VisitStore) and the footer.
- Simplify `HeroSection` to display a single full-screen image (`/assets/generated/hero-photo-1.dim_900x1200.webp`) and remove headline/paragraph/CTA, decorative gradients, and any secondary image block.
- Remove/hide the floating WhatsApp button on the homepage so only the image is present.
- Ensure image alt text/ARIA labels are in English and remain generic (do not identify/name the person in the photo).

**User-visible outcome:** Visiting the root route shows only one full-screen image, with no additional sections, footer, text, or floating buttons.
