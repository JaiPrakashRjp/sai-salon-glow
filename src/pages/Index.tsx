import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Scissors, Sparkles, Heart, ChevronDown, Star, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn, ScaleIn, ParallaxImage } from '@/components/animations/AnimatedSection';
import { fetchApprovedTestimonials, type Testimonial } from '@/utils/testimonial-utils';
import heroImage from '@/assets/main hero section image.jpeg';
const hairImage = '/gallery/service-hair.jpeg';
const skinImage = '/gallery/service-skin.jpeg';
const makeupImage = '/gallery/service-makeup.jpeg';
import whySaiImage from '@/assets/gallery/pic2.jpg';

const Index = () => {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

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
    { title: 'Experienced Stylists', description: 'Over 20 years of expertise in hair, skin & makeup artistry.' },
    { title: 'Premium Products', description: 'We use only professional-grade, tested products from top brands.' },
    { title: 'Personalized Care', description: 'Every service is tailored to your unique needs and preferences.' },
    { title: 'Hygienic Environment', description: 'Sanitized tools and clean spaces for your safety and comfort.' },
  ];



  return (
    <Layout>
      {/* Hero Section — Ultra Premium with Parallax + Blur Reveal */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center md:justify-end overflow-hidden pt-20 pb-6 md:pt-0 md:pb-12">
        {/* Background Image with blur reveal + parallax */}
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img
            src={heroImage}
            alt="Sai Salon"
            className="w-full h-[120%] object-cover animate-hero-zoom"
          />
          {/* Cinematic gradient — full coverage on mobile, left-heavy on desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/50 md:bg-gradient-to-r md:from-black/95 md:via-black/75 md:to-black/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
          {/* Warm gold tint — dreamy feel */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,_rgba(212,175,55,0.06)_0%,_transparent_70%)]" />
        </motion.div>

        {/* Gold corner frame — hidden on mobile, shown on desktop */}
        <div className="absolute inset-0 z-[2] pointer-events-none hidden md:block">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 2 }}
            className="absolute top-28 bottom-10 left-10 right-10 lg:top-28 lg:bottom-12 lg:left-14 lg:right-14"
          >
            <div className="absolute top-0 left-0 w-24 h-[1px] bg-gradient-to-r from-gold/30 to-transparent" />
            <div className="absolute top-0 left-0 h-24 w-[1px] bg-gradient-to-b from-gold/30 to-transparent" />
            <div className="absolute top-0 right-0 w-24 h-[1px] bg-gradient-to-l from-gold/30 to-transparent" />
            <div className="absolute top-0 right-0 h-24 w-[1px] bg-gradient-to-b from-gold/30 to-transparent" />
            <div className="absolute bottom-0 left-0 w-24 h-[1px] bg-gradient-to-r from-gold/30 to-transparent" />
            <div className="absolute bottom-0 left-0 h-24 w-[1px] bg-gradient-to-t from-gold/30 to-transparent" />
            <div className="absolute bottom-0 right-0 w-24 h-[1px] bg-gradient-to-l from-gold/30 to-transparent" />
            <div className="absolute bottom-0 right-0 h-24 w-[1px] bg-gradient-to-t from-gold/30 to-transparent" />
          </motion.div>
        </div>

        {/* Floating gold particles — fewer on mobile */}
        <div className="absolute inset-0 z-[1] overflow-hidden pointer-events-none hidden md:block">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-gold/25"
              style={{
                left: `${12 + i * 14}%`,
                top: `${25 + (i % 3) * 22}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: 4 + i * 0.7,
                repeat: Infinity,
                delay: i * 1,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* Hero Content */}
        <motion.div className="relative z-10 container mx-auto px-5 md:px-6 lg:px-12 w-full" style={{ opacity: heroOpacity }}>
          <div className="max-w-2xl">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="flex items-center gap-3 mb-4 md:mb-6"
            >
              <div className="w-8 md:w-10 h-[1px] bg-gold/50" />
              <span className="text-gold/70 text-[9px] md:text-[11px] tracking-[0.3em] md:tracking-[0.35em] uppercase font-medium">
                Est. 2012 &mdash; Bangalore
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="font-heading mb-4 md:mb-6"
            >
              <span className="block text-cream/40 text-xs md:text-lg lg:text-xl font-light tracking-[0.2em] md:tracking-[0.25em] uppercase mb-2 md:mb-3">
                Bangalore's Trusted Salon for
              </span>
              <span className="block text-cream text-[2.5rem] md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight">
                Bridal & Premium
              </span>
              <span className="block text-gold text-[2.5rem] md:text-6xl lg:text-7xl font-bold leading-[0.9] tracking-tight mt-1">
                Grooming
              </span>
            </motion.h1>

            {/* Gold divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="origin-left mb-4 md:mb-5"
            >
              <div className="w-12 md:w-20 h-[2px] bg-gradient-to-r from-gold to-gold/10" />
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-cream/45 text-xs md:text-base max-w-md mb-6 md:mb-8 leading-relaxed font-light pr-10 md:pr-0"
            >
              Premium hair, skin & makeup services crafted with precision and passion. Experience the art of transformation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-2.5 md:gap-3 mb-8 md:mb-10 pr-10 md:pr-0"
            >
              <Link
                to="/contact"
                className="group inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-3.5 text-[10px] md:text-xs font-semibold tracking-[0.15em] uppercase bg-gold text-primary hover:bg-gold-light transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.25)]"
              >
                Book Appointment
                <ArrowRight className="w-3 h-3 md:w-3.5 md:h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/hair"
                className="inline-flex items-center justify-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-3.5 text-[10px] md:text-xs font-medium tracking-[0.15em] uppercase border border-cream/15 text-cream/60 hover:border-gold/40 hover:text-gold transition-all duration-500 backdrop-blur-sm"
              >
                Our Services
              </Link>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="flex gap-6 md:gap-12 pt-5 md:pt-6 border-t border-cream/8"
            >
              {[
                { value: '20+', label: 'Years' },
                { value: '100+', label: 'Brides' },
                { value: '15+', label: 'Brands' },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="block text-gold text-xl md:text-3xl font-heading font-bold leading-none">{stat.value}</span>
                  <span className="text-cream/25 text-[8px] md:text-[10px] tracking-[0.15em] md:tracking-[0.2em] uppercase mt-1 md:mt-1.5 block">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator — hidden on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-6 right-8 md:right-14 z-10 hidden md:block"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center text-gold/25"
          >
            <span className="text-[9px] tracking-[0.3em] uppercase mb-1.5">Scroll</span>
            <ChevronDown className="w-3.5 h-3.5" />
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
