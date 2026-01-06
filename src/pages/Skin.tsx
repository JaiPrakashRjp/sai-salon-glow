import { motion } from 'framer-motion';
import { Sparkles, Droplets } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import skinImage from '@/assets/service-skin.jpg';

const Skin = () => {
  const threadingServices = [
    'Eyebrows', 'Upper Lip', 'Lower Lip', 'Neck', 'Chin', 'Forehead', 'Sidelock', 'Full Face'
  ];

  const waxingAreas = [
    { area: 'Arms', options: ['Full Arms', 'Half Arms', '3/4 Arms'] },
    { area: 'Legs', options: ['Full Leg', 'Half Leg', '3/4 Leg'] },
    { area: 'Body', options: ['Under Arms', 'Stomach', 'Back (Blouse Line)', 'Feet', 'Full Body'] },
    { area: 'Face', options: ['Sidelock', 'Full Face', 'Upper Lip', 'Chin', 'Neck'] },
  ];

  const waxTypes = ['Honey', 'Rica', 'Chocolate', 'Brazilian'];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={skinImage} alt="Skin Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              Skin Services
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 max-w-2xl">
              Radiant Skin Care
            </h1>
            <p className="text-cream-dark text-lg max-w-xl">
              Professional threading and waxing services for smooth, flawless skin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Threading */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Threading Services</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Precise and gentle threading for clean, defined features.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {threadingServices.map((service, index) => (
              <FadeIn key={service} delay={index * 0.05}>
                <div className="service-card text-center">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Sparkles className="w-5 h-5 text-accent" />
                  </div>
                  <h4 className="font-heading font-semibold">{service}</h4>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Waxing */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Droplets className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Waxing Services</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl mb-6">
              Smooth, long-lasting results with our range of premium wax options.
            </p>
            
            {/* Wax Type Badges */}
            <div className="flex flex-wrap gap-3">
              {waxTypes.map((type) => (
                <span key={type} className="px-4 py-2 bg-gold/20 text-foreground rounded-full text-sm font-medium">
                  {type} Wax
                </span>
              ))}
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {waxingAreas.map((category, index) => (
              <FadeIn key={category.area} delay={index * 0.1}>
                <div className="service-card h-full">
                  <h4 className="font-heading font-semibold text-lg mb-4 text-accent">{category.area}</h4>
                  <ul className="space-y-3">
                    {category.options.map((option) => (
                      <li key={option} className="text-muted-foreground text-sm flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-gold rounded-full mt-2" />
                        {option}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>

          <p className="text-sm text-muted-foreground mt-8 text-center italic">
            Brazilian wax available for selected areas. Ask our experts for recommendations.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default Skin;
