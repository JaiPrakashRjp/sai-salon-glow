import { motion } from 'framer-motion';
import { Sparkles, Droplets, Sun, Gem, Hand, Ear } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import MenuCard from '@/components/MenuCard';
const skinImage = '/gallery/service-skin.jpeg';

const Skin = () => {
  const threadingMenu = {
    title: 'Threading Services',
    subtitle: 'Precise and gentle threading for clean, defined features',
    sections: [
      {
        title: 'Face Threading',
        icon: <Sparkles className="w-5 h-5" />,
        items: [
          { name: 'Eyebrows', description: 'Perfect arch shaping for your face', price: '₹50' },
          { name: 'Upper Lip', description: 'Quick and gentle hair removal', price: '₹30' },
          { name: 'Lower Lip', description: 'Smooth and clean finish', price: '₹30' },
          { name: 'Neck', description: 'Neat and tidy neckline', price: '₹40' },
          { name: 'Chin', description: 'Precise threading for defined jawline', price: '₹40' },
          { name: 'Forehead', description: 'Clean and smooth forehead', price: '₹30' },
          { name: 'Sidelock', description: 'Refined side profile', price: '₹40' },
          { name: 'Full Face', description: 'Complete facial threading service', price: '₹240' },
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
        priceColumns: ['Honey', 'Rica', 'Chocolate', 'Brazilian'],
        items: [
          { name: 'Full Arms', prices: { Honey: '₹300', Rica: '₹400', Chocolate: '₹350' } },
          { name: 'Half Arms', prices: { Honey: '₹200', Rica: '₹300', Chocolate: '₹250' } },
          { name: '3/4 Arms', prices: { Honey: '₹250', Rica: '₹350', Chocolate: '₹300' } },
        ],
      },
      {
        title: 'Legs',
        priceColumns: ['Honey', 'Rica', 'Chocolate', 'Brazilian'],
        items: [
          { name: 'Full Leg', prices: { Honey: '₹350', Rica: '₹500', Chocolate: '₹400' } },
          { name: 'Half Leg', prices: { Honey: '₹250', Rica: '₹300', Chocolate: '₹300' } },
          { name: '3/4 Leg', prices: { Honey: '₹300', Rica: '₹400', Chocolate: '₹350' } },
        ],
      },
      {
        title: 'Body',
        priceColumns: ['Honey', 'Rica', 'Chocolate', 'Brazilian'],
        items: [
          { name: 'Under Arms', prices: { Honey: '₹100', Rica: '₹150', Chocolate: '₹120', Brazilian: '₹150' } },
          { name: 'Stomach', prices: { Honey: '₹350', Rica: '₹450', Chocolate: '₹380' } },
          { name: 'Back (Blouse Line)', prices: { Honey: '₹300', Rica: '₹500', Chocolate: '₹400' } },
          { name: 'Feet', prices: { Honey: '₹100', Rica: '₹150', Chocolate: '₹120' } },
          { name: 'Full Body', prices: { Honey: '₹1,300', Rica: '₹2,500', Chocolate: '₹1,800' } },
        ],
      },
      {
        title: 'Face',
        priceColumns: ['Honey', 'Rica', 'Chocolate', 'Brazilian'],
        items: [
          { name: 'Sidelock', prices: { Honey: '₹80', Rica: '₹100', Chocolate: '₹90', Brazilian: '₹100' } },
          { name: 'Full Face', prices: { Honey: '₹200', Rica: '₹300', Chocolate: '₹250' } },
          { name: 'Upper Lip', prices: { Honey: '₹50', Rica: '₹80', Chocolate: '₹60' } },
          { name: 'Chin', prices: { Honey: '₹50', Rica: '₹80', Chocolate: '₹60', Brazilian: '₹70' } },
          { name: 'Neck', prices: { Honey: '₹50', Rica: '₹80', Chocolate: '₹60', Brazilian: '₹150' } },
        ],
      },
    ],
  };

  const tanRemovalMenu = {
    title: 'Skin Treatment',
    subtitle: 'Tan removal and skin rejuvenation services',
    sections: [
      {
        title: 'Tan Removal Treatment',
        icon: <Sun className="w-5 h-5" />,
        items: [
          { name: 'Face De-Tan', price: '₹450*' },
          { name: 'Face Un-Tan', price: '₹800' },
          { name: 'Neck De-Tan', price: '₹200*' },
          { name: 'Neck Un-Tan', price: '₹300' },
          { name: 'Face & Neck De-Tan', price: '₹600*' },
          { name: 'Face & Neck Un-Tan', price: '₹1,000' },
          { name: 'Hand Tan Removal', price: '₹850*' },
          { name: 'Under Arms', price: '₹200*' },
          { name: 'Leg Tan Removal', price: '₹850*' },
          { name: 'Foot Tan Removal', price: '₹400*' },
          { name: 'Back Tan Removal', price: '₹600*' },
        ],
        note: '*Prices may vary based on area and condition',
      },
    ],
  };

  const facialsMenu = {
    title: 'Facials',
    subtitle: 'Rejuvenating facial treatments for glowing skin',
    sections: [
      {
        title: 'Standard Facials',
        icon: <Sparkles className="w-5 h-5" />,
        items: [
          { name: 'Regular Facial', price: '₹800' },
          { name: 'Fruit Facial', price: '₹900' },
          { name: 'Papaya Facial', price: '₹900' },
          { name: 'Banana Facial', price: '₹800' },
          { name: 'Orange Facial', price: '₹1,000' },
          { name: 'Wine Facial', price: '₹950' },
          { name: 'Pearl Facial', price: '₹950' },
          { name: 'Gold Facial', price: '₹1,500' },
          { name: 'Diamond Facial', price: '₹1,400' },
          { name: 'Platinum Facial', price: '₹1,500' },
        ],
        note: 'Cleanup 40% off on the mentioned charges',
      },
      {
        title: 'Premium Facials',
        icon: <Gem className="w-5 h-5" />,
        items: [
          { name: 'Aroma Skin Lightening Facial', price: '₹1,800' },
          { name: 'Active Charcoal Facial', price: '₹2,000' },
          { name: '24 Karat Gold Facial', price: '₹2,200' },
          { name: 'O3+ Facial', price: '₹2,500' },
          { name: 'Oxygen Facial', price: '₹2,500' },
          { name: 'Flawless Bridal Glow Facial', price: '₹2,800' },
        ],
        note: 'Facial with Hydra Machine will be extra ₹1,500 on the mentioned charges',
      },
      {
        title: 'Hydra Facials',
        items: [
          { name: 'Regular Hydra Facial', price: '₹3,000' },
          { name: 'Japanese Hydra Facial', price: '₹4,500' },
          { name: 'Korean Hydra Facial', price: '₹6,000' },
        ],
      },
    ],
  };

  const nailsMenu = {
    title: 'Manicure, Pedicure & More',
    subtitle: 'Complete nail care and additional services',
    sections: [
      {
        title: 'Manicure & Pedicure',
        icon: <Hand className="w-5 h-5" />,
        items: [
          { name: 'Regular Manicure', price: '₹250' },
          { name: 'French Manicure', price: '₹300' },
          { name: 'Crystal Manicure', price: '₹350' },
          { name: 'Regular Pedicure', price: '₹400' },
          { name: 'French Pedicure', price: '₹450' },
          { name: 'Crystal Pedicure', price: '₹500' },
          { name: 'Nail Cut & File', price: '₹100' },
          { name: 'Nail Polish', price: '₹120' },
        ],
      },
      {
        title: 'Additional Services',
        icon: <Ear className="w-5 h-5" />,
        items: [
          { name: 'Derma Planning', description: 'Professional dermaplaning for smooth, radiant skin', price: '₹1,500' },
          { name: 'Ear Piercing', description: 'Safe and hygienic ear piercing', price: '₹170' },
        ],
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
              Professional threading, waxing, facials, and skin treatments for smooth, flawless skin.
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

          <div className="flex flex-col gap-8 max-w-3xl mx-auto">
            <MenuCard {...threadingMenu} />
            <MenuCard {...waxingMenu} />
            <MenuCard {...tanRemovalMenu} />
            <MenuCard {...facialsMenu} />
            <MenuCard {...nailsMenu} />
          </div>

          {/* Home Services Banner */}
          <AnimatedSection className="mt-12 max-w-3xl mx-auto">
            <div className="bg-primary text-primary-foreground rounded-2xl p-6 md:p-8 text-center">
              <h3 className="font-heading text-xl md:text-2xl font-bold text-gold mb-3">
                Home Services Available
              </h3>
              <p className="text-cream-dark">
                No extra charge for bills of <span className="text-gold font-semibold">₹1,000</span> or more.
                <br />
                <span className="text-gold font-semibold">₹200</span> extra if below ₹1,000.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Skin;
