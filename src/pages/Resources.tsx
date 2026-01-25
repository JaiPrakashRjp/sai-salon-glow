import { motion } from 'framer-motion';
import { Image, Package } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import hairImage from '@/assets/service-hair.jpg';
import skinImage from '@/assets/service-skin.jpg';
import makeupImage from '@/assets/service-makeup.jpg';

// Brand Logo Imports (only files without spaces in names)
import lorealLogo from '@/assets/loreal-logo.png';
import matrixLogo from '@/assets/matrix-club-logo.png';
import schwarzkopfLogo from '@/assets/schwarzkopf-professional-logo-png_seeklogo-123625.png';
import gkHairLogo from '@/assets/gk_hair_w_salon_coral_springs_products.png';

// Helper component for Brand Cards - REDESIGNED WITH LARGER GOLD LOGOS
const BrandCard = ({ brand, index }: { brand: string; index: number }) => {
  const logoSlug = brand
    .toLowerCase()
    .replace(/'/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  // Map brand names to their logo files
  const logoOverrides: Record<string, string> = {
    // Hair brands - External URLs
    'Brillare': 'https://www.brillare.co.in/cdn/shop/files/logo.svg?height=100&v=1719305859',
    'Beardo': 'https://cdn.brandfetch.io/idlsrfdxwW/w/261/h/101/theme/light/logo.png?c=1bxid64Mup7aczewSAYMX&t=1667567361157',
    'Streax Professional': 'https://professional.streax.in/wp-content/uploads/2020/12/streax-pro-logo-big.png',
    // Hair brands - Local imports
    'L\'Oréal Professionnel': lorealLogo,
    'Matrix': matrixLogo,
    'Schwarzkopf Professional': schwarzkopfLogo,
    'GK Hair': gkHairLogo,
    // Hair brands - Public folder logos
    'Garnier': '/brands/garnier.png',
    'iNOA': '/brands/inoa.png',
    // Skin brands - External URLs
    'FYC Professional': 'https://fycprofessional.com/cdn/shop/files/fyc_Logo_b95e181b-f386-472a-bc06-d9c623805065.png?v=1737368760&width=500',
    'Lotus Professional': 'https://lotus-professional.com/cdn/shop/files/LP_Logo_ba432d4e-6d6d-4af9-9fc2-1dae4206dd23_110x@2x.png?v=1672664389',
    'O3+': 'https://www.kindpng.com/picc/m/409-4096563_o3-logo-hd-png-download.png',
    'Raaga Professional': 'https://www.raagaprofessional.com/cdn/shop/files/Raaga_Logo-01.png?v=1728972735&width=320',
    // Makeup brands - External URLs
    'Kryolan': 'https://static3.kryolan.com/sites/all/themes/kryolan/img/kryolan-professional-make-up-logo.svg',
    'M·A·C Cosmetics': '/brands/mac.png',
    'Bobbi Brown': '/brands/bobbi-brown.png',
    'Huda Beauty': '/brands/huda-beauty.png',
    'Jacqueline USA': 'https://jaqulineusa.com/cdn/shop/files/jaquline-logo-1_300x.png?v=1645427347',
    'Laura Mercier': '/brands/laura-mercier.png',
    'Too Faced': '/brands/too-faced.png',
    'NARS': '/brands/nars.png',
    'L.A. Girl': '/brands/la-girl.png',
    'Smashbox': 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrtwd36l4bDTLHBsPXVN3wV-F2lcxSAcnXyQ&s',
    'NYX Professional Makeup': '/brands/nyx.png',
    'Recode Studios': 'https://shop.recodestudios.com/cdn/shop/files/Recode_Logo.png?v=1699509411&width=600',
    'Pixi': '/brands/pixi.png',
    'Sephora': '/brands/sephora.png',
    'Urban Decay': '/brands/urban-decay.png',

    'PAC Cosmetics': 'https://www.paccosmetics.com/cdn/shop/files/LOGO_White.png?v=1702369204&width=100',
    'e.l.f. Cosmetics': '/brands/elf.png',
    'Maybelline New York': '/brands/maybelline.png',
    'Inglot': '/brands/inglot.png',
  };

  const imgSrc = logoOverrides[brand] || `/brands/${logoSlug}.png`;

  return (
    <div className="h-full w-[220px] md:w-[260px] flex-shrink-0">
      <div className="group bg-charcoal p-8 rounded-2xl flex items-center justify-center h-48 hover:bg-charcoal/80 hover:-translate-y-1 transition-all duration-300 border border-white/5 hover:border-gold/30 shadow-lg hover:shadow-gold/10 cursor-pointer">
        <div className="relative w-full h-full flex items-center justify-center">
          <img
            src={imgSrc}
            alt={`${brand} logo`}
            className="w-full h-full object-contain transition-all duration-300"
            style={{
              filter: 'brightness(0) saturate(100%) invert(81%) sepia(35%) saturate(885%) hue-rotate(357deg) brightness(88%) contrast(90%)',
            }}
          />
        </div>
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
    'L\'Oréal Professionnel', 'Matrix', 'Brillare', 'Streax Professional',
    'Schwarzkopf Professional', 'Garnier', 'iNOA', 'GK Hair', 'Beardo'
  ];

  const skinBrands = [
    'Raaga Professional', 'Lotus Professional', 'FYC Professional'
  ];

  const makeupBrands = [
    'Kryolan', 'M·A·C Cosmetics', 'Bobbi Brown', 'Huda Beauty',
    'Jacqueline USA', 'Laura Mercier', 'Too Faced',
    'NARS', 'L.A. Girl', 'NYX Professional Makeup',
    'Recode Studios', 'Pixi', 'Sephora', 'Urban Decay'
    , 'PAC Cosmetics', 'e.l.f. Cosmetics',
    'Maybelline New York', 'Inglot'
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
