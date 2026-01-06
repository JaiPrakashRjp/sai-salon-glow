import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle, Send } from 'lucide-react';
import Layout from '@/components/Layout';
import { AnimatedSection, FadeIn } from '@/components/animations/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    time: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Appointment Request Sent!",
      description: "We'll get back to you within 24 hours.",
    });
    setFormData({ name: '', phone: '', email: '', service: '', date: '', time: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              Contact Us
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Get In Touch
            </h1>
            <p className="text-cream-dark text-lg max-w-xl mx-auto">
              Ready for your transformation? Book an appointment or reach out with any questions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 lg:py-28 bg-cream">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedSection>
              <div className="service-card">
                <h3 className="font-heading text-2xl font-bold mb-6">Book Appointment</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <Input 
                      name="name"
                      placeholder="Full Name *"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="h-12"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      name="phone"
                      type="tel"
                      placeholder="Phone Number *"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="h-12"
                    />
                    <Input 
                      name="email"
                      type="email"
                      placeholder="Email (Optional)"
                      value={formData.email}
                      onChange={handleChange}
                      className="h-12"
                    />
                  </div>
                  <Select onValueChange={(value) => setFormData({ ...formData, service: value })}>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select Service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hair">Hair Services</SelectItem>
                      <SelectItem value="skin">Skin Services</SelectItem>
                      <SelectItem value="makeup">Makeup Services</SelectItem>
                      <SelectItem value="bridal">Bridal Package</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input 
                      name="date"
                      type="date"
                      placeholder="Preferred Date"
                      value={formData.date}
                      onChange={handleChange}
                      className="h-12"
                    />
                    <Input 
                      name="time"
                      type="time"
                      placeholder="Preferred Time"
                      value={formData.time}
                      onChange={handleChange}
                      className="h-12"
                    />
                  </div>
                  <Textarea 
                    name="message"
                    placeholder="Any special requests or notes..."
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                  />
                  <Button type="submit" className="w-full h-12 btn-hero">
                    <Send className="w-4 h-4 mr-2" />
                    Send Request
                  </Button>
                </form>
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <div className="space-y-8">
              <FadeIn delay={0.1}>
                <div className="service-card">
                  <h4 className="font-heading font-semibold text-lg mb-6">Contact Details</h4>
                  <ul className="space-y-4">
                    <li>
                      <a href="tel:08035534990" className="flex items-center gap-4 text-muted-foreground hover:text-accent transition-colors group">
                        <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center group-hover:bg-accent transition-colors">
                          <Phone className="w-5 h-5 text-accent group-hover:text-accent-foreground" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="font-medium text-foreground">080-3553 4990</p>
                        </div>
                      </a>
                    </li>
                    <li>
                      <a href="https://wa.me/918123572272" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-muted-foreground hover:text-accent transition-colors group">
                        <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center group-hover:bg-green-500 transition-colors">
                          <MessageCircle className="w-5 h-5 text-green-600 group-hover:text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">WhatsApp</p>
                          <p className="font-medium text-foreground">+91 81235 72272</p>
                        </div>
                      </a>
                    </li>
                    <li className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                        <MapPin className="w-5 h-5 text-accent" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-medium text-foreground">Bengaluru, Karnataka, India</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="service-card">
                  <h4 className="font-heading font-semibold text-lg mb-6">Follow Us</h4>
                  <div className="space-y-4">
                    <a 
                      href="https://www.instagram.com/makeover_with_sai" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center group-hover:bg-pink-500 transition-colors">
                        <Instagram className="w-5 h-5 text-pink-500 group-hover:text-white" />
                      </div>
                      <span className="font-medium">@makeover_with_sai</span>
                    </a>
                    <a 
                      href="https://www.instagram.com/saree_drapist_manjula" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <div className="w-12 h-12 bg-pink-500/10 rounded-xl flex items-center justify-center group-hover:bg-pink-500 transition-colors">
                        <Instagram className="w-5 h-5 text-pink-500 group-hover:text-white" />
                      </div>
                      <span className="font-medium">@saree_drapist_manjula</span>
                    </a>
                    <a 
                      href="https://www.facebook.com/SaiKarthee" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 text-muted-foreground hover:text-accent transition-colors group"
                    >
                      <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
                        <Facebook className="w-5 h-5 text-blue-500 group-hover:text-white" />
                      </div>
                      <span className="font-medium">Sai Karthee (Makeover with sai)</span>
                    </a>
                  </div>
                </div>
              </FadeIn>

              {/* Map Placeholder */}
              <FadeIn delay={0.3}>
                <div className="service-card overflow-hidden p-0">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d248849.84916296514!2d77.49085452890918!3d12.954517009617468!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae1670c9b44e6d%3A0xf8dfc3e8517e4fe0!2sBengaluru%2C%20Karnataka%2C%20India!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                    width="100%"
                    height="250"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-12 bg-primary">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:08035534990" className="btn-hero">
              <Phone className="w-5 h-5" />
              Call Now
            </a>
            <a 
              href="https://wa.me/918123572272" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-gold"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
