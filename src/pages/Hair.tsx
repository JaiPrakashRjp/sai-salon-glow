import { motion } from 'framer-motion';
import { Scissors, Droplets, Palette, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import MenuCard from '@/components/MenuCard';
import hairImage from '@/assets/service-hair.jpg';

const Hair = () => {
  const oilTreatmentMenu = {
    title: 'Head Massage & Oil Treatments',
    subtitle: 'Relaxing, scalp-focused services for nourishment',
    sections: [
      {
        title: 'Oil Massages',
        icon: <Droplets className="w-5 h-5" />,
        items: [
          { name: 'Pure Coconut Oil Head Massage', description: 'Deep nourishment and relaxation for scalp and hair' },
          { name: 'Shrigandham Oil Head Massage', description: 'Traditional Ayurvedic formula for stress relief' },
          { name: 'Navratna Oil Head Massage', description: 'Cooling and refreshing for the scalp' },
        ],
      },
      {
        title: 'Oil Treatments',
        icon: <Sparkles className="w-5 h-5" />,
        items: [
          { name: 'Pure Castor Oil Treatment', description: 'Improves overall hair nourishment and strength' },
          { name: 'Rosemary Oil Treatment', description: 'Promotes hair growth and increases thickness' },
          { name: 'Tea Tree Oil Treatment', description: 'Prevents dryness and keeps scalp flake-free' },
          { name: 'Olive Oil Treatment', description: 'Deep moisturizing, softening, and conditioning' },
          { name: 'Almond Oil Treatment', description: 'Repairs damaged hair and enhances firmness' },
        ],
        note: 'Essential oil upgrades available upon request',
      },
    ],
  };

  const haircutMenu = {
    title: 'Haircut & Styling',
    subtitle: 'Fresh, clean cuts with professional finishing',
    sections: [
      {
        title: 'General',
        icon: <Scissors className="w-5 h-5" />,
        items: [
          { name: 'Basic Haircut with Blow Dry', description: 'Classic cut with professional blow dry finish' },
          { name: 'Advanced Haircut with Blow Dry', description: 'Trendy styles with precision cutting' },
          { name: 'Hair Wash with Shampoo', description: 'Refreshing wash with premium shampoo' },
          { name: 'Hair Wash with Shampoo & Conditioner', description: 'Complete wash for silky smooth hair' },
          { name: 'Blow Style & Setting', description: 'Professional styling for any occasion' },
        ],
      },
      {
        title: "Men's Services",
        items: [
          { name: 'Beard Trim', description: 'Clean and precise beard maintenance' },
          { name: 'Beard Trim with Shape', description: 'Sculpted beard shaping for a sharp look' },
        ],
      },
      {
        title: 'Kids & Boys',
        items: [
          { name: 'Kids Haircut (below 5 yrs)', description: 'Gentle cuts for little ones' },
          { name: 'Kids Change of Hairstyle', description: 'Fun new looks for children' },
          { name: "Boy's Haircut (below 15 yrs)", description: 'Trendy cuts for young boys' },
          { name: "Boy's Change of Hairstyle", description: 'Fresh style transformations' },
        ],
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
        items: [
          { name: 'Garnier', description: 'Trusted quality for vibrant colours' },
          { name: 'Raaga', description: 'Natural-looking results' },
          { name: 'Matrix', description: 'Professional salon-grade colours' },
          { name: 'Majirel (L\'Oréal)', description: 'Long-lasting, rich tones' },
          { name: 'iNOA (L\'Oréal)', description: 'Oil-based, ammonia-free formula' },
          { name: 'Wella', description: 'Brilliant colour with shine' },
          { name: 'Schwarzkopf', description: 'Expert colour technology' },
        ],
      },
      {
        title: 'Highlights',
        items: [
          { name: 'Streax Highlights', description: 'Per line application for subtle dimension' },
          { name: 'Global Highlights', description: 'Per section for all-over brightness' },
        ],
        note: 'Root touch-up available at special pricing. Enquire at salon.',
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
        items: [
          { name: 'Anti-Dandruff Hair Spa', description: 'Flake-free scalp, removes excess oil, prevents dryness' },
          { name: 'Hairfall-Reduction Hair Spa', description: 'Reduces hair fall, thicker appearance, nourishes scalp' },
          { name: 'Smoothening & Anti-Frizz Hair Spa', description: 'Tames frizz, adds shine, manageable hair' },
          { name: 'Hair Growth Treatment (Rosemary)', description: 'Reduces breakage, nourishes scalp, strengthens follicles' },
        ],
      },
      {
        title: 'Advanced Treatments',
        items: [
          { name: 'Hair Straightening / Smoothening', description: 'Long-lasting straight hair, frizz control, silky finish' },
          { name: 'Keratin Hair Taming', description: 'Deep conditioning, reduces styling time, healthy shine' },
          { name: 'Protein Hair Botox', description: 'Repairs damage, restores elasticity, volume and bounce' },
        ],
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

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <MenuCard {...oilTreatmentMenu} />
            <MenuCard {...haircutMenu} />
            <MenuCard {...colorMenu} />
            <MenuCard {...treatmentMenu} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Hair;
