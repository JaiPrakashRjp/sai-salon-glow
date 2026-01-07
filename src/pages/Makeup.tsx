import { motion } from 'framer-motion';
import { Crown, Heart, Sparkles, Camera, Star } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection } from '@/components/animations/AnimatedSection';
import MenuCard from '@/components/MenuCard';
import makeupImage from '@/assets/service-makeup.jpg';

const Makeup = () => {
  const bridalMenu = {
    title: 'Bridal & Wedding',
    subtitle: 'Your dream look for the most special day',
    sections: [
      {
        title: 'Bridal Services',
        icon: <Crown className="w-5 h-5" />,
        items: [
          { name: 'Bridal Makeup - HD', description: 'High-definition makeup for flawless photos and videos' },
          { name: 'Bridal Makeup - Airbrush', description: 'Long-lasting, lightweight finish that stays perfect all day' },
          { name: 'Bridal Makeup - Traditional', description: 'Classic bridal look with traditional techniques' },
          { name: 'Engagement Makeup', description: 'Glamorous yet elegant look for your engagement ceremony' },
          { name: 'Reception Makeup', description: 'Stunning transformation for your reception party' },
        ],
        note: 'Pre-bridal packages available. Enquire for details.',
      },
    ],
  };

  const partyMenu = {
    title: 'Party & Occasions',
    subtitle: 'Stand out at any event',
    sections: [
      {
        title: 'Event Makeup',
        icon: <Sparkles className="w-5 h-5" />,
        items: [
          { name: 'Party Makeup', description: 'Glamorous look tailored to your outfit and style' },
          { name: 'Festival Makeup', description: 'Vibrant, long-lasting makeup for festive celebrations' },
          { name: 'Corporate Event Makeup', description: 'Professional yet polished look for work events' },
          { name: 'Photo Shoot Makeup', description: 'Camera-ready makeup for professional shoots' },
        ],
      },
      {
        title: 'Everyday Looks',
        icon: <Star className="w-5 h-5" />,
        items: [
          { name: 'Simple Day Makeup', description: 'Enhance natural beauty with subtle, fresh makeup' },
          { name: 'Office Makeup', description: 'Professional and polished for the workplace' },
          { name: 'Casual Outing Makeup', description: 'Light, refreshing look for any day' },
        ],
      },
    ],
  };

  const packagesMenu = {
    title: 'Makeover Packages',
    subtitle: 'Complete transformation experiences',
    sections: [
      {
        title: 'Complete Makeovers',
        icon: <Camera className="w-5 h-5" />,
        items: [
          { name: 'Complete Makeover - Basic', description: 'Hair styling + makeup for a refreshed look' },
          { name: 'Complete Makeover - Premium', description: 'Skin prep + hair styling + professional makeup' },
          { name: 'Complete Makeover - Luxury', description: 'Full transformation with all premium services' },
        ],
      },
      {
        title: 'Saree Draping',
        icon: <Heart className="w-5 h-5" />,
        items: [
          { name: 'Traditional Saree Draping', description: 'Classic draping styles for any occasion' },
          { name: 'Modern Saree Draping', description: 'Contemporary styles for a trendy look' },
          { name: 'Bridal Saree Draping', description: 'Expert draping for your wedding day' },
          { name: 'Lehenga Styling', description: 'Perfect pleating and styling for lehengas' },
        ],
        note: 'Follow @saree_drapist_manjula on Instagram for inspiration',
      },
    ],
  };

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={makeupImage} alt="Makeup Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              Makeup Services
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 max-w-2xl">
              Flawless Makeup Artistry
            </h1>
            <p className="text-cream-dark text-lg max-w-xl">
              From bridal glamour to everyday elegance, look stunning for every occasion.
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
              Makeup Service Menu
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional makeup for every occasion, using premium products
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            <MenuCard {...bridalMenu} />
            <MenuCard {...partyMenu} />
            <MenuCard {...packagesMenu} />
          </div>
        </div>
      </section>

      {/* Social Links */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <AnimatedSection>
            <h3 className="font-heading text-2xl font-bold mb-4">Follow Our Work</h3>
            <p className="text-cream-dark mb-6">See our latest transformations on Instagram</p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://www.instagram.com/makeover_with_sai" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-accent rounded-full font-medium hover:bg-accent/90 transition-colors"
              >
                @makeover_with_sai
              </a>
              <a 
                href="https://www.instagram.com/saree_drapist_manjula" 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gold text-primary rounded-full font-medium hover:bg-gold-light transition-colors"
              >
                @saree_drapist_manjula
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Makeup;
