import { motion } from 'framer-motion';
import { Scissors, Droplets, Palette, SprayCan, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import hairImage from '@/assets/service-hair.jpg';

const Hair = () => {
  const oilTreatments = [
    { name: 'Pure Coconut Oil Head Massage', benefit: 'Deep nourishment and relaxation for scalp and hair.' },
    { name: 'Shrigandham Oil Head Massage', benefit: 'Traditional Ayurvedic formula for stress relief.' },
    { name: 'Navratna Oil Head Massage', benefit: 'Cooling and refreshing for the scalp.' },
    { name: 'Pure Castor Oil Treatment', benefit: 'Improves overall hair nourishment and strength.' },
    { name: 'Rosemary Oil Treatment', benefit: 'Promotes hair growth and increases thickness.' },
    { name: 'Tea Tree Oil Treatment', benefit: 'Prevents dryness and keeps scalp flake-free.' },
    { name: 'Olive Oil Treatment', benefit: 'Deep moisturizing, softening, and conditioning.' },
    { name: 'Almond Oil Treatment', benefit: 'Repairs damaged hair and enhances firmness.' },
  ];

  const haircutServices = {
    general: [
      'Basic Haircut with Blow Dry',
      'Advanced Haircut with Blow Dry',
      'Hair Wash with Shampoo',
      'Hair Wash with Shampoo & Conditioner',
      'Blow Style & Setting',
    ],
    men: [
      'Beard Trim',
      'Beard Trim with Shape',
    ],
    kids: [
      'Kids Haircut (below 5 yrs)',
      'Kids Change of Hairstyle',
      "Boy's Haircut (below 15 yrs)",
      "Boy's Change of Hairstyle",
    ],
  };

  const colorBrands = [
    'Garnier', 'Raaga', 'Matrix', 'Majirel (L\'Oréal)', 'iNOA (L\'Oréal)', 'Wella', 'Schwarzkopf'
  ];

  const advancedTreatments = [
    { 
      name: 'Anti-Dandruff Hair Spa', 
      benefits: ['Scalp flake-free', 'Removes excess scalp oil', 'Prevents dryness']
    },
    { 
      name: 'Hairfall-Reduction Hair Spa', 
      benefits: ['Reduces hair fall', 'Thicker, fuller appearance', 'Nourishes scalp']
    },
    { 
      name: 'Smoothening & Anti-Frizz Hair Spa', 
      benefits: ['Tames frizz', 'Adds shine', 'Smooth, manageable hair']
    },
    { 
      name: 'Hair Growth Treatment (Rosemary Oil)', 
      benefits: ['Reduces breakage', 'Nourishes scalp', 'Strengthens follicles']
    },
    { 
      name: 'Hair Straightening / Smoothening', 
      benefits: ['Long-lasting straight hair', 'Frizz control', 'Silky finish']
    },
    { 
      name: 'Keratin Hair Taming', 
      benefits: ['Deep conditioning', 'Reduces styling time', 'Healthy shine']
    },
    { 
      name: 'Protein Hair Botox', 
      benefits: ['Repairs damage', 'Restores elasticity', 'Volume and bounce']
    },
  ];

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

      {/* Oil Treatments */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Droplets className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Head Massage & Oil Treatments</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Relaxing, scalp-focused services designed to nourish your hair and calm your mind.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {oilTreatments.map((item, index) => (
              <FadeIn key={item.name} delay={index * 0.05}>
                <div className="service-card h-full">
                  <h4 className="font-heading font-semibold text-lg mb-2">{item.name}</h4>
                  <p className="text-muted-foreground text-sm">{item.benefit}</p>
                </div>
              </FadeIn>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6 italic">
            * Essential oil upgrades available upon request.
          </p>
        </div>
      </section>

      {/* Haircut & Styling */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Scissors className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Haircut & Styling</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Fresh, clean cuts with professional finishing and styling for everyone.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FadeIn delay={0.1}>
              <div className="service-card">
                <h4 className="font-heading font-semibold text-lg mb-4 flex items-center gap-2">
                  <Scissors className="w-5 h-5 text-accent" /> General
                </h4>
                <ul className="space-y-3">
                  {haircutServices.general.map((service) => (
                    <li key={service} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="service-card">
                <h4 className="font-heading font-semibold text-lg mb-4">Men's Services</h4>
                <ul className="space-y-3">
                  {haircutServices.men.map((service) => (
                    <li key={service} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="service-card">
                <h4 className="font-heading font-semibold text-lg mb-4">Kids & Boys</h4>
                <ul className="space-y-3">
                  {haircutServices.kids.map((service) => (
                    <li key={service} className="text-muted-foreground text-sm flex items-start gap-2">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Hair Colouring */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Palette className="w-6 h-6 text-gold" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Hair Colouring</h2>
            </div>
            <p className="text-cream-dark max-w-2xl mx-auto">
              Ammonia-free global and root touch-up services using premium professional brands.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 mb-10">
            {colorBrands.map((brand, index) => (
              <FadeIn key={brand} delay={index * 0.1}>
                <div className="bg-charcoal p-4 rounded-xl text-center">
                  <p className="font-medium text-cream text-sm">{brand}</p>
                </div>
              </FadeIn>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FadeIn delay={0.2}>
              <div className="bg-charcoal p-6 rounded-2xl">
                <h4 className="font-heading font-semibold text-lg mb-3">Highlights</h4>
                <ul className="space-y-2 text-cream-dark text-sm">
                  <li>• Streax Highlights (per line)</li>
                  <li>• Global Highlights (per section)</li>
                </ul>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="bg-charcoal p-6 rounded-2xl">
                <h4 className="font-heading font-semibold text-lg mb-3">Root Touch-up</h4>
                <p className="text-cream-dark text-sm">
                  Root touch-up available at special pricing. Enquire at the salon for personalized recommendations.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Advanced Treatments */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Hair Treatments & Advanced Services</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Premium treatments for healthier, shinier, and more manageable hair.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advancedTreatments.map((item, index) => (
              <FadeIn key={item.name} delay={index * 0.1}>
                <div className="service-card h-full">
                  <h4 className="font-heading font-semibold text-lg mb-4">{item.name}</h4>
                  <ul className="space-y-2">
                    {item.benefits.map((benefit) => (
                      <li key={benefit} className="text-muted-foreground text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Hair;
