import { motion } from 'framer-motion';
import { Heart, Shield, Users, Award, Sparkles } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import heroImage from '@/assets/hero-salon.jpg';

const About = () => {
  const philosophy = [
    { icon: Heart, title: 'Personalized Consultations', description: 'Every client receives individual attention and tailored recommendations.' },
    { icon: Shield, title: 'Hygienic Environment', description: 'Sanitized tools, clean spaces, and safety-first practices.' },
    { icon: Users, title: 'Trained & Certified Experts', description: 'Our team stays updated with the latest techniques and trends.' },
    { icon: Award, title: 'Premium Products', description: 'Only the best professional-grade products for optimal results.' },
  ];

  const team = [
    { name: 'Sai', role: 'Founder & Lead Makeup Artist', bio: 'With over a decade of experience in bridal and fashion makeup.' },
    { name: 'Manjula', role: 'Saree Draping Specialist', bio: 'Expert in traditional and contemporary saree styling.' },
    { name: 'Hair Styling Team', role: 'Senior Stylists', bio: 'Skilled in cuts, color, and advanced hair treatments.' },
  ];

  const timeline = [
    { year: '2015', milestone: 'Sai Salon founded in Bangalore' },
    { year: '2017', milestone: 'Introduced advanced hair treatments' },
    { year: '2019', milestone: 'Launched bridal makeup studio' },
    { year: '2022', milestone: 'Expanded services with skincare treatments' },
    { year: '2024', milestone: 'Celebrating 100+ happy brides' },
  ];

  return (
    <Layout>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Sai Salon" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/50" />
        </div>
        <div className="relative z-10 container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-medium tracking-wide mb-6">
              About Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-cream mb-6 max-w-2xl">
              Our Story
            </h1>
            <p className="text-cream-dark text-lg max-w-xl">
              A Bangalore-based salon dedicated to redefining beauty with personalized care.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">
                Where Beauty Meets Excellence
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                At Sai Salon, we believe that everyone deserves to feel beautiful. Founded in Bangalore, our salon has grown from a small studio to a trusted destination for hair, skin, and makeup services.
              </p>
              <p className="text-muted-foreground">
                Our commitment to quality, hygiene, and personalized care has made us the go-to choice for brides, professionals, and anyone looking to enhance their natural beauty. We use only premium products and stay current with the latest trends and techniques.
              </p>
            </AnimatedSection>

            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                <div className="service-card text-center">
                  <span className="block text-4xl font-bold text-accent mb-2">100+</span>
                  <span className="text-muted-foreground text-sm">Happy Brides</span>
                </div>
                <div className="service-card text-center">
                  <span className="block text-4xl font-bold text-accent mb-2">20+</span>
                  <span className="text-muted-foreground text-sm">Years Experience</span>
                </div>
                <div className="service-card text-center">
                  <span className="block text-4xl font-bold text-accent mb-2">50+</span>
                  <span className="text-muted-foreground text-sm">Services Offered</span>
                </div>
                <div className="service-card text-center">
                  <span className="block text-4xl font-bold text-accent mb-2">5⭐</span>
                  <span className="text-muted-foreground text-sm">Client Rating</span>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block text-accent font-medium tracking-wide uppercase text-sm mb-4">
              Our Philosophy
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              What Sets Us Apart
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {philosophy.map((item, index) => (
              <FadeIn key={item.title} delay={index * 0.1}>
                <div className="service-card h-full text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8 text-accent" />
                  </div>
                  <h4 className="font-heading font-semibold text-lg mb-3">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block text-gold font-medium tracking-wide uppercase text-sm mb-4">
              Our Team
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Meet the Experts
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <FadeIn key={member.name} delay={index * 0.1}>
                <div className="bg-charcoal p-8 rounded-3xl text-center">
                  <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-10 h-10 text-accent" />
                  </div>
                  <h4 className="font-heading font-semibold text-xl text-cream mb-2">{member.name}</h4>
                  <p className="text-gold text-sm mb-4">{member.role}</p>
                  <p className="text-cream-dark text-sm">{member.bio}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block text-accent font-medium tracking-wide uppercase text-sm mb-4">
              Our Journey
            </span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
              Milestones
            </h2>
          </AnimatedSection>

          <div className="max-w-2xl mx-auto">
            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.1}>
                <div className="flex gap-6 mb-8 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-accent-foreground font-bold text-sm">
                      {item.year}
                    </div>
                    {index < timeline.length - 1 && (
                      <div className="w-0.5 h-full bg-border mt-2" />
                    )}
                  </div>
                  <div className="service-card flex-1">
                    <p className="font-medium">{item.milestone}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
