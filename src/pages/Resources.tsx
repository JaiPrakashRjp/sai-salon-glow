import { motion } from 'framer-motion';
import { Image, Package } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import hairImage from '@/assets/service-hair.jpg';
import skinImage from '@/assets/service-skin.jpg';
import makeupImage from '@/assets/service-makeup.jpg';

// Helper component for Brand Cards - DARK THEME VARIANT
const BrandCard = ({ brand, index }: { brand: string; index: number }) => {
  const logoSlug = brand
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return (
    <div className="h-full w-[160px] md:w-[200px] flex-shrink-0">
      <div className="group bg-charcoal p-4 rounded-xl flex flex-col items-center justify-center gap-3 h-32 hover:bg-charcoal/80 hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-gold/20 shadow-lg hover:shadow-gold/5 cursor-pointer">
        <div className="relative w-16 h-16 flex items-center justify-center">
          <img
            src={`/brands/${logoSlug}.png`}
            alt={`${brand} logo`}
            className="w-full h-full object-contain opacity-100 transition-opacity"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          {/* Visual Placeholder (Fallback) */}
          <div
            className="hidden w-12 h-12 bg-gradient-to-br from-cream/10 to-cream/5 rounded-full items-center justify-center group-hover:from-gold/20 group-hover:to-gold/10 transition-all duration-500"
            style={{ display: 'none' }}
            ref={(el) => {
              if (el && el.previousElementSibling && (el.previousElementSibling as HTMLImageElement).style.display === 'none') {
                el.style.display = 'flex';
              }
            }}
          >
            <span className="font-heading font-bold text-cream/40 group-hover:text-gold transition-colors text-lg">
              {brand.charAt(0)}
            </span>
          </div>
          <div className="absolute inset-0 flex items-center justify-center -z-10">
            <div className="w-12 h-12 bg-gradient-to-br from-cream/10 to-cream/5 rounded-full flex items-center justify-center group-hover:from-gold/20 group-hover:to-gold/10 transition-all duration-500">
              <span className="font-heading font-bold text-cream/40 group-hover:text-gold transition-colors text-lg">
                {brand.charAt(0)}
              </span>
            </div>
          </div>
        </div>
        <p className="font-medium text-cream text-center text-xs md:text-sm group-hover:text-gold transition-colors line-clamp-2">
          {brand}
        </p>
      </div>
    </div>
  );
};

// Brand Marquee Component
const BrandMarquee = ({ brands, direction = 'left' }: { brands: string[], direction?: 'left' | 'right' }) => {
  const marqueeBrands = [...brands, ...brands, ...brands];

  return (
    <div className="relative overflow-hidden group/marquee py-4">
      {/* Dark Theme: Gradient from PRIMARY to transparent */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-primary to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-primary to-transparent z-10" />

      <motion.div
        className="flex gap-6"
        animate={{
          x: direction === 'left' ? ['0%', '-33.33%'] : ['-33.33%', '0%']
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: brands.length * 2,
            ease: "linear",
          },
        }}
        whileHover={{ animationPlayState: 'paused' }}
      >
        {marqueeBrands.map((brand, index) => (
          <BrandCard key={`${brand}-${index}`} brand={brand} index={index} />
        ))}
      </motion.div>
    </div>
  );
};

// CSS-based marquee for easier pause-on-hover control
const CSSMarquee = ({ brands, reverse = false }: { brands: string[], reverse?: boolean }) => {
  const marqueeBrands = [...brands, ...brands, ...brands];

  return (
    <div className="relative overflow-hidden py-4 group">
      {/* Dark Theme: Gradient from PRIMARY to transparent */}
      <div className="absolute left-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

      <div className={`flex gap-6 w-max animate-marquee ${reverse ? 'flex-row-reverse' : ''} group-hover:[animation-play-state:paused]`}>
        {marqueeBrands.map((brand, index) => (
          <BrandCard key={`${brand}-${index}`} brand={brand} index={index} />
        ))}
      </div>

      <style>{`
         @keyframes marquee {
           0% { transform: translateX(0); }
           100% { transform: translateX(-33.33%); }
         }
         @keyframes marquee-reverse {
            0% { transform: translateX(-33.33%); }
            100% { transform: translateX(0); }
         }
         .animate-marquee {
           animation: marquee 40s linear infinite;
         }
         .animate-marquee-reverse {
            animation: marquee-reverse 40s linear infinite;
         }
       `}</style>
    </div>
  )
}

const Resources = () => {
  const galleryItems = [
    { image: hairImage, title: 'Warm Balayage', description: 'Soft layers with golden highlights' },
    { image: skinImage, title: 'Glow Facial', description: 'Radiant skin treatment' },
    { image: makeupImage, title: 'Bridal Glam', description: 'Traditional bridal makeup' },
    { image: hairImage, title: 'Keratin Treatment', description: 'Smooth, frizz-free finish' },
    { image: makeupImage, title: 'Party Ready', description: 'Evening makeup look' },
    { image: skinImage, title: 'Deep Cleanse', description: 'Pore-refining facial' },
  ];

  const hairBrands = [
    'L\'Oréal Professionnel', 'Matrix', 'Brillare', 'Wella Professionals',
    'Streax Professional', 'Schwarzkopf Professional', 'Calen', 'Garnier',
    'Indus Valley', 'iNOA', 'GK Hair', 'Beardo'
  ];

  const skinBrands = [
    'Raaga Professional', 'Lotus Professional', 'Kanpeki', 'FYC Professional',
    'Blossom Kochhar', 'VLCC Natural Sciences', 'Astaberry', 'O3+', 'Nature\'s Essence'
  ];

  const makeupBrands = [
    'Kryolan', 'M·A·C Cosmetics', 'Bobbi Brown', 'Huda Beauty',
    'Jacqueline USA', 'Laura Mercier', 'Artistry', 'Too Faced',
    'NARS', 'L.A. Girl', 'Smashbox', 'NYX Professional Makeup',
    'Recode Studios', 'Pixi', 'Sephora', 'Urban Decay',
    'Charlotte Tilbury', 'PAC Cosmetics', 'e.l.f. Cosmetics',
    'Maybelline New York', 'Kay Beauty', 'Inglot'
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              Resources
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Inspiration Hub
            </h1>
            <p className="text-cream-dark text-lg max-w-xl mx-auto">
              Explore our gallery and discover the professional products we trust.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Lookbook Gallery */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Image className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Lookbook Gallery</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Browse our transformations for inspiration.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryItems.map((item, index) => (
              <FadeIn key={item.title + index} delay={index * 0.1}>
                <div className="group relative overflow-hidden rounded-2xl aspect-square">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div>
                      <h4 className="font-heading font-semibold text-cream text-lg">{item.title}</h4>
                      <p className="text-cream-dark text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights - DARK THEME */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-16 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Package className="w-6 h-6 text-gold" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Products We Use</h2>
            </div>
            <p className="text-cream-dark max-w-2xl mx-auto mb-8">
              We trust only the finest professional brands to ensure exceptional results for every service.
            </p>
          </AnimatedSection>

          <div className="space-y-16">
            {/* Hair Brands */}
            <div>
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px bg-gold/30 w-12 md:w-24"></div>
                <h3 className="font-heading text-2xl md:text-3xl font-semibold text-center text-gold">Hair Care & Styling</h3>
                <div className="h-px bg-gold/30 w-12 md:w-24"></div>
              </div>
              <CSSMarquee brands={hairBrands} />
            </div>

            {/* Skin Brands */}
            <div>
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px bg-gold/30 w-12 md:w-24"></div>
                <h3 className="font-heading text-2xl md:text-3xl font-semibold text-center text-gold">Skincare Essentials</h3>
                <div className="h-px bg-gold/30 w-12 md:w-24"></div>
              </div>
              {/* Reverse direction */}
              <div className="relative overflow-hidden py-4 group">
                {/* Dark Theme: Gradient from PRIMARY to transparent */}
                <div className="absolute left-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-r from-primary to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 md:w-24 bg-gradient-to-l from-primary to-transparent z-10 pointer-events-none" />

                <div className={`flex gap-6 w-max animate-marquee-reverse group-hover:[animation-play-state:paused]`}>
                  {[...skinBrands, ...skinBrands, ...skinBrands].map((brand, index) => (
                    <BrandCard key={`${brand}-${index}`} brand={brand} index={index} />
                  ))}
                </div>
              </div>
            </div>

            {/* Makeup Brands */}
            <div>
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-px bg-gold/30 w-12 md:w-24"></div>
                <h3 className="font-heading text-2xl md:text-3xl font-semibold text-center text-gold">Premium Makeup</h3>
                <div className="h-px bg-gold/30 w-12 md:w-24"></div>
              </div>
              <CSSMarquee brands={makeupBrands} />
            </div>
          </div>

          <style>{`
             @keyframes marquee {
               0% { transform: translateX(0); }
               100% { transform: translateX(-33.33%); }
             }
             @keyframes marquee-reverse {
               0% { transform: translateX(-33.33%); }
               100% { transform: translateX(0); }
             }
             .animate-marquee {
               animation: marquee 40s linear infinite;
             }
             .animate-marquee-reverse {
                animation: marquee-reverse 40s linear infinite;
             }
           `}</style>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
