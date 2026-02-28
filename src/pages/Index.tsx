import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors, Sparkles, Heart, ChevronDown, Star, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn, ScaleIn, ParallaxImage } from '@/components/animations/AnimatedSection';
import { fetchApprovedTestimonials, type Testimonial } from '@/utils/testimonial-utils';
import heroImage from '@/assets/main hero section image.jpeg';
const hairImage = '/gallery/service-hair.jpeg';
const skinImage = '/gallery/service-skin.jpeg';
const makeupImage = '/gallery/service-makeup.jpeg';
import whySaiImage from '@/assets/gallery/10.jpeg';

const Index = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  // Fetch testimonials on mount
  useEffect(() => {
    const loadTestimonials = async () => {
      setLoadingTestimonials(true);
      const data = await fetchApprovedTestimonials();
      setTestimonials(data);
      setLoadingTestimonials(false);
    };

    loadTestimonials();
  }, []);

  // Auto-advance testimonials slider
  useEffect(() => {
    if (testimonials.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) =>
        prev === testimonials.length - 1 ? 0 : prev + 1
      );
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonialIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentTestimonialIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const services = [
    {
      title: 'Hair',
      description: 'Transform your look with expert styling, coloring, and treatments.',
      image: hairImage,
      link: '/hair',
      icon: Scissors,
    },
    {
      title: 'Skin',
      description: 'Rejuvenate your skin with premium facials, threading, and waxing.',
      image: skinImage,
      link: '/skin',
      icon: Sparkles,
    },
    {
      title: 'Makeup',
      description: 'Look stunning for any occasion with our professional makeup artists.',
      image: makeupImage,
      link: '/makeup',
      icon: Heart,
    },
  ];

  const highlights = [
    { title: 'Experienced Stylists', description: 'Over 10 years of expertise in hair, skin & makeup artistry.' },
    { title: 'Premium Products', description: 'We use only professional-grade, tested products from top brands.' },
    { title: 'Personalized Care', description: 'Every service is tailored to your unique needs and preferences.' },
    { title: 'Hygienic Environment', description: 'Sanitized tools and clean spaces for your safety and comfort.' },
  ];



  return (
    <Layout>
      {/* Hero Section — Ultra Premium */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with slow zoom */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Sai Salon Interior"
            className="w-full h-full object-cover animate-hero-zoom"
          />
          {/* Cinematic dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-black/90" />
          {/* Heavy vignette edges */}
          <div className="absolute inset-0 shadow-[inset_0_0_250px_100px_rgba(0,0,0,0.95)]" />
          {/* Warm gold tint in center */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(38,70%,60%,0.1)_0%,_transparent_60%)]" />
          {/* Film grain texture */}
          <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E')]" />
        </div>

        {/* Floating gold particles */}
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gold/40"
              style={{
                left: `${15 + i * 14}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.8, 0],
                scale: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                delay: i * 0.7,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Decorative gold corner frames */}
        <div className="absolute inset-0 z-[2] pointer-events-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1.5 }}
            className="absolute inset-8 md:inset-16 lg:inset-20"
          >
            {/* Top-left corner */}
            <div className="absolute top-0 left-0 w-16 md:w-24 h-16 md:h-24 border-t border-l border-gold/25" />
            {/* Top-right corner */}
            <div className="absolute top-0 right-0 w-16 md:w-24 h-16 md:h-24 border-t border-r border-gold/25" />
            {/* Bottom-left corner */}
            <div className="absolute bottom-0 left-0 w-16 md:w-24 h-16 md:h-24 border-b border-l border-gold/25" />
            {/* Bottom-right corner */}
            <div className="absolute bottom-0 right-0 w-16 md:w-24 h-16 md:h-24 border-b border-r border-gold/25" />
          </motion.div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          {/* Decorative top ornament */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div className="w-10 md:w-16 h-[1px] bg-gradient-to-r from-transparent to-gold/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
            <div className="w-10 md:w-16 h-[1px] bg-gradient-to-l from-transparent to-gold/50" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="mb-6"
          >
            <span className="inline-block px-6 py-2.5 border border-gold/30 text-gold rounded-full text-[10px] md:text-xs font-medium tracking-[0.3em] uppercase backdrop-blur-sm bg-gold/[0.03]">
              Premium Salon in Bangalore
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-cream mb-4 leading-tight"
          >
            <span className="block tracking-[0.2em] md:tracking-[0.3em] uppercase text-2xl md:text-4xl lg:text-5xl font-extralight text-cream/70 mb-3">
              Redefining
            </span>
            <span className="block text-gold text-5xl md:text-7xl lg:text-8xl">
              Hair, Skin & Makeup
            </span>
          </motion.h1>

          {/* Ornamental gold divider */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1, delay: 0.7, ease: 'easeOut' }}
            className="flex items-center justify-center gap-3 my-8"
          >
            <div className="w-16 md:w-24 h-[1px] bg-gradient-to-r from-transparent to-gold/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-gold/50 animate-pulse" />
            <div className="w-16 md:w-24 h-[1px] bg-gradient-to-l from-transparent to-gold/60" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
            className="text-cream-dark/70 text-sm md:text-base lg:text-lg tracking-[0.08em] max-w-lg mx-auto mb-14 font-light leading-relaxed"
          >
            Experience luxury beauty services with personalized care from our expert stylists.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-5 justify-center"
          >
            <Link to="/contact" className="group relative inline-flex items-center justify-center gap-2 px-10 py-4 text-sm font-medium tracking-[0.15em] uppercase transition-all duration-500 ease-out rounded-full bg-accent text-white hover:bg-salon-red-dark hover:scale-105 hover:shadow-luxury">
              Book Appointment
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link to="/hair" className="inline-flex items-center justify-center gap-2 px-10 py-4 text-sm font-medium tracking-[0.15em] uppercase transition-all duration-500 ease-out rounded-full border border-cream/20 text-cream/80 hover:border-gold/40 hover:text-gold hover:bg-gold/[0.05] backdrop-blur-sm">
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-gold/40"
          >
            <span className="text-[10px] tracking-[0.3em] uppercase mb-2">Scroll</span>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-accent font-medium tracking-wide uppercase text-sm mb-4">
              Our Services
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Beauty Redefined
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From stunning hair transformations to radiant skin treatments and flawless makeup artistry.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.2}>
                <Link
                  to={service.link}
                  className="group block relative overflow-hidden rounded-3xl aspect-[3/4] shadow-luxury-lg"
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-[800ms] ease-out group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/30 to-transparent group-hover:via-primary/20 transition-all duration-500" />
                  {/* Gold border on hover */}
                  <div className="absolute inset-3 border border-gold/0 group-hover:border-gold/30 rounded-2xl transition-all duration-700" />

                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-2.5 bg-accent rounded-full">
                        <service.icon className="w-5 h-5 text-accent-foreground" />
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-cream">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-cream-dark mb-6">
                      {service.description}
                    </p>
                    <span className="inline-flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all">
                      View {service.title} Services
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why Sai Salon */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <span className="inline-block text-accent font-medium tracking-wide uppercase text-sm mb-4">
                Why Choose Us
              </span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Why Sai Salon?
              </h2>
              <p className="text-muted-foreground mb-10 text-lg">
                We believe every client deserves a personalized beauty experience. Our commitment to excellence sets us apart.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {highlights.map((item, index) => (
                  <FadeIn key={item.title} delay={index * 0.1} direction="left">
                    <div className="service-card">
                      <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                        <Sparkles className="w-5 h-5 text-accent" />
                      </div>
                      <h4 className="font-heading font-semibold text-lg mb-2">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.description}</p>
                    </div>
                  </FadeIn>
                ))}
              </div>
            </AnimatedSection>

            <ScaleIn delay={0.3}>
              <div className="relative">
                <motion.div
                  className="overflow-hidden rounded-3xl aspect-[4/5]"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                >
                  <motion.img
                    src={whySaiImage}
                    alt="Bridal Makeup by Sai Salon"
                    className="w-full h-full object-cover object-top"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                  />
                </motion.div>
              </div>
            </ScaleIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-gold font-medium tracking-wide uppercase text-sm mb-4">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              What Our Clients Say
            </h2>
          </AnimatedSection>

          {loadingTestimonials ? (
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gold"></div>
              <p className="mt-4 text-cream-dark">Loading testimonials...</p>
            </div>
          ) : testimonials.length === 0 ? (
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-cream-dark text-lg mb-6">
                Be the first to share your experience with us!
              </p>
              <Link to="/submit-testimonial" className="btn-gold inline-flex items-center gap-2">
                Write a Review
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="relative max-w-4xl mx-auto">
              {/* Testimonial Slider */}
              <div className="overflow-hidden">
                <motion.div
                  key={currentTestimonialIndex}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="bg-charcoal p-8 lg:p-12 rounded-3xl"
                >
                  <div className="flex items-center gap-1 mb-6 justify-center">
                    {[...Array(testimonials[currentTestimonialIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-cream-dark text-lg lg:text-xl mb-8 italic text-center">
                    "{testimonials[currentTestimonialIndex].text}"
                  </p>
                  <p className="font-heading font-semibold text-cream text-xl text-center">
                    {testimonials[currentTestimonialIndex].name}
                  </p>
                </motion.div>
              </div>

              {/* Navigation Controls */}
              {testimonials.length > 1 && (
                <>
                  <button
                    onClick={prevTestimonial}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 lg:-translate-x-12 bg-gold hover:bg-gold/90 text-primary p-3 rounded-full transition-all shadow-lg"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 lg:translate-x-12 bg-gold hover:bg-gold/90 text-primary p-3 rounded-full transition-all shadow-lg"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Dots Indicator */}
                  <div className="flex items-center justify-center gap-2 mt-8">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentTestimonialIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${index === currentTestimonialIndex
                            ? 'bg-gold w-8'
                            : 'bg-cream-dark/50 hover:bg-cream-dark'
                          }`}
                        aria-label={`Go to testimonial ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}

              {/* Write a Review Link */}
              <div className="text-center mt-12">
                <Link
                  to="/submit-testimonial"
                  className="inline-flex items-center gap-2 text-gold hover:text-gold/80 font-medium transition-colors"
                >
                  Share your experience
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 lg:py-32 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Ready for Your Transformation?
            </h2>
            <p className="text-muted-foreground text-lg mb-10">
              Book your appointment today and experience the Sai Salon difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:08035534990"
                className="btn-hero"
              >
                <Phone className="w-5 h-5" />
                Call Now
              </a>
              <a
                href="https://wa.me/918123572272"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold"
              >
                WhatsApp Us
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
