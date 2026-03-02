import { motion } from 'framer-motion';
import { Scissors, Droplets, Palette, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import MenuCard from '@/components/MenuCard';
const hairImage = '/gallery/service-hair.jpeg';

const Hair = () => {
  const haircutMenu = {
    title: 'Haircut & Styling',
    subtitle: 'Fresh, clean cuts with professional finishing',
    sections: [
      {
        title: 'General',
        icon: <Scissors className="w-5 h-5" />,
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Basic Haircut with Blow Dry', description: 'Classic cut with professional blow dry finish', prices: { Men: '₹170', Women: '₹250' } },
          { name: 'Advanced Haircut with Blow Dry', description: 'Trendy styles with precision cutting', prices: { Men: '₹200', Women: '₹600' } },
          { name: 'Hair Wash with Shampoo', description: 'Refreshing wash with premium shampoo', prices: { Men: '₹50', Women: '₹100' } },
          { name: 'Hair Wash with Shampoo & Conditioner', description: 'Complete wash for silky smooth hair', prices: { Men: '₹100', Women: '₹200' } },
          { name: 'Blow Style & Setting', description: 'Professional styling for any occasion', prices: { Women: '₹400' } },
        ],
      },
      {
        title: "Men's Services",
        items: [
          { name: 'Beard Trim / Shape', description: 'Clean and precise beard maintenance', price: '₹80' },
          { name: 'Beard Trim with Shape', description: 'Sculpted beard shaping for a sharp look', price: '₹100' },
        ],
      },
      {
        title: 'Kids & Boys',
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Kids Haircut (below 5 yrs)', description: 'Gentle cuts for little ones', prices: { Men: '₹150', Women: '₹150' } },
          { name: 'Kids Change of Hairstyle', description: 'Fun new looks for children', prices: { Men: '₹170', Women: '₹200' } },
          { name: "Boy's Haircut (below 15 yrs)", description: 'Trendy cuts for young boys', prices: { Men: '₹150' } },
          { name: "Boy's Change of Hairstyle", description: 'Fresh style transformations', prices: { Men: '₹180' } },
        ],
      },
    ],
  };

  const oilTreatmentMenu = {
    title: 'Head Massage & Oil Treatments',
    subtitle: 'Relaxing, scalp-focused services for nourishment',
    sections: [
      {
        title: 'Head Massage',
        icon: <Droplets className="w-5 h-5" />,
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Pure Coconut Oil', description: 'Deep nourishment and relaxation for scalp and hair', prices: { Men: '₹150', Women: '₹250' } },
          { name: 'Shrigandham Oil', description: 'Traditional Ayurvedic formula for stress relief', prices: { Men: '₹150', Women: '₹250' } },
          { name: 'Navratna Oil', description: 'Cooling and refreshing for the scalp', prices: { Men: '₹170', Women: '₹270' } },
        ],
      },
      {
        title: 'Oil Treatments',
        icon: <Sparkles className="w-5 h-5" />,
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Pure Castor Oil', description: 'Improves overall hair nourishment and strength', prices: { Men: '₹200', Women: '₹300' } },
          { name: 'Rosemary Oil', description: 'Promotes hair growth and increases thickness', prices: { Men: '₹250', Women: '₹350' } },
          { name: 'Tea Tree Oil', description: 'Prevents dryness and keeps scalp flake-free', prices: { Men: '₹250', Women: '₹350' } },
          { name: 'Olive Oil', description: 'Deep moisturizing, softening, and conditioning', prices: { Men: '₹200', Women: '₹300' } },
          { name: 'Almond Oil', description: 'Repairs damaged hair and enhances firmness', prices: { Men: '₹200', Women: '₹300' } },
        ],
        note: 'Adding Essential Oil extra ₹50/-',
      },
    ],
  };

  const colorMenu = {
    title: 'Hair Colouring',
    subtitle: 'Ammonia-free professional colour services',
    sections: [
      {
        title: 'Premium Brands Available',
        icon: <Palette className="w-5 h-5" />,
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Garnier', description: 'Trusted quality for vibrant colours', prices: { Men: '₹220', Women: '₹700*' } },
          { name: 'Raaga', description: 'Natural-looking results', prices: { Men: '₹250', Women: '₹800*' } },
          { name: 'Matrix', description: 'Professional salon-grade colours', prices: { Men: '₹300', Women: '₹1,000*' } },
          { name: 'Majirel (L\'Oréal)', description: 'Long-lasting, rich tones', prices: { Men: '₹350', Women: '₹1,350*' } },
          { name: 'iNOA (L\'Oréal)', description: 'Oil-based, ammonia-free formula', prices: { Men: '₹400', Women: '₹1,400*' } },
          { name: 'Wella', description: 'Brilliant colour with shine', prices: { Men: '₹350', Women: '₹1,300*' } },
          { name: 'Schwarzkopf', description: 'Expert colour technology', prices: { Men: '₹350', Women: '₹1,300*' } },
        ],
        note: 'Root Touch up 50% off on the mentioned charges. *Women\'s pricing may vary based on hair length.',
      },
      {
        title: 'Highlights',
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Streax Highlights (per line)', description: 'Per line application for subtle dimension', prices: { Men: '₹50*', Women: '₹200*' } },
          { name: 'Global Highlights (per section)', description: 'Per section for all-over brightness', prices: { Women: '₹300*' } },
        ],
      },
    ],
  };

  const treatmentMenu = {
    title: 'Hair Treatments & Advanced Services',
    subtitle: 'Premium treatments for healthier, shinier hair',
    sections: [
      {
        title: 'Hair Spa',
        icon: <Sparkles className="w-5 h-5" />,
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Anti-Dandruff', description: 'Flake-free scalp, removes excess oil, prevents dryness', prices: { Men: '₹900*', Women: '₹1,800*' } },
          { name: 'Hairfall Reduction', description: 'Reduces hair fall, thicker appearance, nourishes scalp', prices: { Men: '₹950*', Women: '₹1,850*' } },
          { name: 'Smoothening & Anti-Frizz', description: 'Tames frizz, adds shine, manageable hair', prices: { Men: '₹1,000*', Women: '₹2,000*' } },
        ],
        note: '*Prices may vary based on hair length',
      },
      {
        title: 'Scalp Treatments',
        priceColumns: ['Men', 'Women'],
        items: [
          { name: 'Dandruff Treatment', description: 'Scalp flake free, removes excess oil, prevents dryness', prices: { Men: '₹800', Women: '₹1,200' } },
          { name: 'Hairfall Reduction Treatment', description: 'Reduces hair fall, gives thicker, fuller & denser hair', prices: { Men: '₹800', Women: '₹1,200' } },
          { name: 'Hair Growth (Rosemary Oil)', description: 'Reduces breakage, nourishes scalp, strengthens follicles', prices: { Men: '₹1,000', Women: '₹1,400' } },
        ],
      },
      {
        title: 'Advanced Treatments',
        items: [
          { name: 'Hair Straightening / Smoothening', description: 'Long-lasting straight hair, frizz control, silky finish', price: '₹4,000*' },
          { name: 'Keratin Hair Taming', description: 'Deep conditioning, reduces styling time, healthy shine', price: '₹5,000*' },
          { name: 'Protein Hair Botox', description: 'Repairs damage, restores elasticity, volume and bounce', price: '₹6,000*' },
        ],
        note: '*Starting price — may vary based on hair length and condition',
      },
    ],
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={hairImage} alt="Hair Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              Hair Services
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 max-w-2xl">
              Expert Hair Care & Styling
            </h1>
            <p className="text-cream-dark text-lg max-w-xl">
              From relaxing head massages to stunning color transformations, we offer comprehensive hair services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Menu Cards */}
      <section className="py-16 lg:py-24 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <span className="inline-block text-accent font-medium tracking-wide uppercase text-sm mb-4">
              Our Services
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Hair Service Menu
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our complete range of professional hair services
            </p>
          </AnimatedSection>

          <div className="flex flex-col gap-8 max-w-3xl mx-auto">
            <MenuCard {...haircutMenu} />
            <MenuCard {...oilTreatmentMenu} />
            <MenuCard {...colorMenu} />
            <MenuCard {...treatmentMenu} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Hair;
