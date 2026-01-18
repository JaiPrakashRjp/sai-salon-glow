import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors, Sparkles, Heart, ChevronDown, Star, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn, ScaleIn, ParallaxImage } from '@/components/animations/AnimatedSection';
import { fetchApprovedTestimonials, type Testimonial } from '@/utils/testimonial-utils';
import heroImage from '@/assets/hero-salon.jpg';
import hairImage from '@/assets/service-hair.jpg';
import skinImage from '@/assets/service-skin.jpg';
import makeupImage from '@/assets/service-makeup.jpg';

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
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Sai Salon Interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/60 to-primary/90" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="mb-8"
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              Premium Salon in Bangalore
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-cream mb-6 leading-tight"
          >
            Redefining
            <span className="block text-gradient-gold">Hair, Skin & Makeup</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="text-cream-dark text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Experience luxury beauty services with personalized care from our expert stylists.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: 'easeOut' }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/contact" className="btn-hero">
              Book Appointment
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/hair" className="btn-hero-outline">
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-cream-dark"
          >
            <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
            <ChevronDown className="w-5 h-5" />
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
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />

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
                <ParallaxImage
                  src={hairImage}
                  alt="Salon Experience"
                  className="rounded-3xl aspect-[4/5]"
                />
                <div className="absolute -bottom-8 -left-8 bg-card p-6 rounded-2xl shadow-luxury-lg max-w-[260px]">
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    "Best salon experience in Bangalore!"
                  </p>
                </div>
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
