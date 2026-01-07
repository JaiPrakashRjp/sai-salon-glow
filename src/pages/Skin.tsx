import { motion } from 'framer-motion';
import { Sparkles, Droplets } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import MenuCard from '@/components/MenuCard';
import skinImage from '@/assets/service-skin.jpg';

const Skin = () => {
  const threadingMenu = {
    title: 'Threading Services',
    subtitle: 'Precise and gentle threading for clean, defined features',
    sections: [
      {
        title: 'Face Threading',
        icon: <Sparkles className="w-5 h-5" />,
        items: [
          { name: 'Eyebrows', description: 'Perfect arch shaping for your face' },
          { name: 'Upper Lip', description: 'Quick and gentle hair removal' },
          { name: 'Lower Lip', description: 'Smooth and clean finish' },
          { name: 'Chin', description: 'Precise threading for defined jawline' },
          { name: 'Forehead', description: 'Clean and smooth forehead' },
          { name: 'Neck', description: 'Neat and tidy neckline' },
          { name: 'Sidelock', description: 'Refined side profile' },
          { name: 'Full Face', description: 'Complete facial threading service' },
        ],
      },
    ],
  };

  const waxingMenu = {
    title: 'Waxing Services',
    subtitle: 'Smooth, long-lasting results with premium wax options',
    sections: [
      {
        title: 'Arms',
        icon: <Droplets className="w-5 h-5" />,
        items: [
          { name: 'Full Arms', description: 'Complete arm waxing from shoulder to wrist' },
          { name: 'Half Arms', description: 'Elbow to wrist or shoulder to elbow' },
          { name: '3/4 Arms', description: 'Extended coverage for smooth arms' },
        ],
      },
      {
        title: 'Legs',
        items: [
          { name: 'Full Leg', description: 'Complete leg waxing from thigh to ankle' },
          { name: 'Half Leg', description: 'Knee to ankle or thigh to knee' },
          { name: '3/4 Leg', description: 'Extended coverage for silky legs' },
        ],
      },
      {
        title: 'Body',
        items: [
          { name: 'Under Arms', description: 'Quick and effective underarm waxing' },
          { name: 'Stomach', description: 'Smooth stomach area' },
          { name: 'Back (Blouse Line)', description: 'Perfect for backless outfits' },
          { name: 'Feet', description: 'Neat and clean feet' },
          { name: 'Full Body', description: 'Complete body waxing package' },
        ],
      },
      {
        title: 'Face',
        items: [
          { name: 'Sidelock', description: 'Clean and defined sidelocks' },
          { name: 'Full Face', description: 'Complete facial waxing' },
          { name: 'Upper Lip', description: 'Quick upper lip waxing' },
          { name: 'Chin', description: 'Smooth chin area' },
          { name: 'Neck', description: 'Clean neckline' },
        ],
        note: 'Brazilian wax available for selected areas',
      },
    ],
  };

  const waxTypes = ['Honey Wax', 'Rica Wax', 'Chocolate Wax', 'Brazilian'];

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

      {/* Wax Types Banner */}
      <section className="py-8 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {waxTypes.map((type) => (
              <motion.span
                key={type}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="px-6 py-2 bg-gold/20 text-gold rounded-full text-sm font-medium border border-gold/30"
              >
                {type}
              </motion.span>
            ))}
          </div>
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
              Skin Service Menu
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Experience smooth, radiant skin with our professional services
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <MenuCard {...threadingMenu} />
            <MenuCard {...waxingMenu} />
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Skin;
