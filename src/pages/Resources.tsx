import { motion } from 'framer-motion';
import { BookOpen, Image, Package, ArrowRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import hairImage from '@/assets/service-hair.jpg';
import skinImage from '@/assets/service-skin.jpg';
import makeupImage from '@/assets/service-makeup.jpg';

const Resources = () => {
  const galleryItems = [
    { image: hairImage, title: 'Warm Balayage', description: 'Soft layers with golden highlights' },
    { image: skinImage, title: 'Glow Facial', description: 'Radiant skin treatment' },
    { image: makeupImage, title: 'Bridal Glam', description: 'Traditional bridal makeup' },
    { image: hairImage, title: 'Keratin Treatment', description: 'Smooth, frizz-free finish' },
    { image: makeupImage, title: 'Party Ready', description: 'Evening makeup look' },
    { image: skinImage, title: 'Deep Cleanse', description: 'Pore-refining facial' },
  ];

  const articles = [
    {
      title: 'How to Maintain Coloured Hair',
      summary: 'Expert tips on keeping your hair color vibrant and healthy between salon visits.',
      category: 'Hair Care',
    },
    {
      title: 'Pre-Bridal Skin Prep Checklist',
      summary: 'Start your bridal skincare routine 3 months before the big day for glowing skin.',
      category: 'Bridal',
    },
    {
      title: 'Everyday Haircare Tips for Busy Professionals',
      summary: 'Quick and effective hair care routines for those with packed schedules.',
      category: 'Hair Care',
    },
    {
      title: 'Choosing the Right Foundation Shade',
      summary: 'A guide to finding your perfect match for flawless makeup every time.',
      category: 'Makeup',
    },
  ];

  const brands = [
    'L\'Oréal Professional',
    'Schwarzkopf',
    'Matrix',
    'Wella',
    'Dermatologist-Approved Skincare',
    'Premium Bridal Makeup Brands',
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
              Explore our gallery, read expert tips, and discover the products we love.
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

      {/* Articles */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <BookOpen className="w-6 h-6 text-accent" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Articles & Tips</h2>
            </div>
            <p className="text-muted-foreground max-w-2xl">
              Expert advice for your beauty journey.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article, index) => (
              <FadeIn key={article.title} delay={index * 0.1}>
                <div className="service-card h-full group cursor-pointer">
                  <span className="inline-block px-3 py-1 bg-accent/10 text-accent rounded-full text-xs font-medium mb-4">
                    {article.category}
                  </span>
                  <h4 className="font-heading font-semibold text-xl mb-3 group-hover:text-accent transition-colors">
                    {article.title}
                  </h4>
                  <p className="text-muted-foreground text-sm mb-4">{article.summary}</p>
                  <span className="inline-flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                    Read more <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="mb-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Package className="w-6 h-6 text-gold" />
              <h2 className="font-heading text-2xl md:text-3xl font-bold">Products We Use</h2>
            </div>
            <p className="text-cream-dark max-w-2xl mx-auto">
              We only use professional-grade products from trusted brands for the best results.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {brands.map((brand, index) => (
              <FadeIn key={brand} delay={index * 0.1}>
                <div className="bg-charcoal p-6 rounded-xl text-center">
                  <p className="font-medium text-cream">{brand}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Resources;
