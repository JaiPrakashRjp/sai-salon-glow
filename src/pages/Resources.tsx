import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, Package, X, ChevronLeft, ChevronRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';

// Gallery images served from public/ (not bundled — loads fast)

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

const galleryImages = [
  '/gallery/pic1.jpg', '/gallery/1.jpeg', '/gallery/2.jpeg',
  '/gallery/3.jpeg', '/gallery/5.jpeg',
  '/gallery/10.jpeg', '/gallery/pic3.jpg', '/gallery/6.jpeg',
  '/gallery/7.jpeg', '/gallery/9.jpeg',
  '/gallery/18.jpeg', '/gallery/12.jpeg', '/gallery/13.jpeg',
  '/gallery/19.jpeg', '/gallery/15.jpeg',
];

// Lightbox component
const Lightbox = ({ images, index, onClose, onPrev, onNext }: {
  images: string[]; index: number; onClose: () => void; onPrev: () => void; onNext: () => void;
}) => (
  <AnimatePresence>
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-6 right-6 text-white/70 hover:text-white z-50 p-2">
        <X className="w-7 h-7" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-gold/30 text-white p-3 rounded-full transition-all z-50"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-gold/30 text-white p-3 rounded-full transition-all z-50"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
      <motion.img
        key={index}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        src={images[index]}
        alt={`Gallery ${index + 1}`}
        className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg"
        onClick={(e) => e.stopPropagation()}
      />
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-wider">
        {index + 1} / {images.length}
      </div>
    </motion.div>
  </AnimatePresence>
);

// Gallery card with skeleton + hover
const GalleryCard = ({ img, index, span, onClick }: {
  img: string; index: number; span: string; onClick: () => void;
}) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.1, ease: [0.25, 0.1, 0.25, 1] }}
      className={span}
    >
      <div
        className="group relative overflow-hidden rounded-2xl cursor-pointer bg-charcoal h-full"
        onClick={onClick}
      >
        {/* Skeleton */}
        {!loaded && (
          <div className="absolute inset-0 rounded-2xl bg-charcoal animate-pulse z-10">
            <div className="w-full h-full rounded-2xl bg-gradient-to-br from-charcoal via-white/[0.03] to-charcoal" />
          </div>
        )}
        {/* Image */}
        <img
          src={img}
          alt={`Gallery ${index + 1}`}
          onLoad={() => setLoaded(true)}
          className={`w-full h-full object-cover object-[center_30%] rounded-2xl transition-all duration-[800ms] ease-out group-hover:scale-110 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {/* Hover: cinematic dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
        {/* Hover: gold inner frame */}
        <div className="absolute inset-3 border border-gold/0 group-hover:border-gold/30 rounded-xl transition-all duration-700" />
      </div>
    </motion.div>
  );
};

// Layout pattern — each image gets a unique grid span for editorial feel
// Pattern repeats every 5 images on desktop
const getGridSpan = (index: number, total: number): string => {
  // If we're in the last incomplete group, fill evenly
  const remaining = total - Math.floor(total / 5) * 5;
  const lastGroupStart = total - remaining;
  if (remaining > 0 && index >= lastGroupStart) {
    return remaining <= 2 ? 'col-span-2 row-span-1' : 'col-span-1 row-span-1';
  }
  const pattern = index % 5;
  switch (pattern) {
    case 0: return 'col-span-2 row-span-2';     // large hero
    case 1: return 'col-span-1 row-span-1';     // small
    case 2: return 'col-span-1 row-span-2';     // tall
    case 3: return 'col-span-1 row-span-1';     // small
    case 4: return 'col-span-1 row-span-1';     // small
    default: return 'col-span-1 row-span-1';
  }
};

const getMobileSpan = (index: number): string => {
  const pattern = index % 3;
  switch (pattern) {
    case 0: return 'col-span-2';  // full width
    case 1: return 'col-span-1';  // half
    case 2: return 'col-span-1';  // half
    default: return 'col-span-1';
  }
};

const Resources = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex((prev) => (prev! === 0 ? galleryImages.length - 1 : prev! - 1))}
          onNext={() => setLightboxIndex((prev) => (prev! === galleryImages.length - 1 ? 0 : prev! + 1))}
        />
      )}

      {/* Editorial Mosaic Gallery */}
      <section className="py-12 lg:py-20 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          {/* Desktop: 4-column editorial grid */}
          <div className="hidden md:grid grid-cols-4 auto-rows-[200px] lg:auto-rows-[240px] gap-3">
            {galleryImages.map((img, index) => (
              <GalleryCard
                key={index}
                img={img}
                index={index}
                span={getGridSpan(index, galleryImages.length)}
                onClick={() => setLightboxIndex(index)}
              />
            ))}
          </div>
          {/* Mobile: 2-column mixed grid */}
          <div className="grid md:hidden grid-cols-2 auto-rows-[220px] gap-2">
            {galleryImages.map((img, index) => (
              <GalleryCard
                key={index}
                img={img}
                index={index}
                span={getMobileSpan(index)}
                onClick={() => setLightboxIndex(index)}
              />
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
