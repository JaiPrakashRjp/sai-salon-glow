import { motion } from 'framer-motion';
import { Heart, Crown, Sparkles, Camera, Star } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import makeupImage from '@/assets/service-makeup.jpg';

const Makeup = () => {
  const makeupServices = [
    {
      name: 'Bridal Makeup',
      description: 'Your dream bridal look with HD, airbrush, or traditional techniques. Long-lasting, camera-ready perfection.',
      icon: Crown,
      ideal: 'Weddings, Receptions',
    },
    {
      name: 'Engagement / Reception Makeup',
      description: 'Glamorous yet elegant looks perfect for engagement ceremonies and reception parties.',
      icon: Heart,
      ideal: 'Engagements, Pre-wedding',
    },
    {
      name: 'Party & Occasion Makeup',
      description: 'Stand out at any event with professional makeup tailored to your outfit and style.',
      icon: Sparkles,
      ideal: 'Parties, Festivals, Events',
    },
    {
      name: 'Simple Day Makeup',
      description: 'Enhance your natural beauty with subtle, fresh makeup for everyday occasions.',
      icon: Star,
      ideal: 'Office, Casual outings',
    },
    {
      name: 'Complete Makeover Packages',
      description: 'Full transformation including hair styling, skin prep, and professional makeup.',
      icon: Camera,
      ideal: 'Photo shoots, Special days',
    },
    {
      name: 'Saree Draping & Styling',
      description: 'Expert saree draping in various styles to complement your look perfectly.',
      icon: Crown,
      ideal: 'All occasions',
    },
  ];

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

      {/* Makeup Services */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <span className="inline-block text-accent font-medium tracking-wide uppercase text-sm mb-4">
              Our Expertise
            </span>
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Makeup Services
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional makeup for every occasion, using premium products for long-lasting, camera-ready results.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {makeupServices.map((service, index) => (
              <FadeIn key={service.name} delay={index * 0.1}>
                <div className="service-card h-full group">
                  <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                    <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
                  </div>
                  <h4 className="font-heading font-semibold text-xl mb-3">{service.name}</h4>
                  <p className="text-muted-foreground text-sm mb-4">{service.description}</p>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-gold bg-gold/10 px-3 py-1.5 rounded-full">
                    Ideal for: {service.ideal}
                  </div>
                </div>
              </FadeIn>
            ))}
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
