import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import logo from '@/assets/sai-salon-logo.png';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { name: 'Hair Services', path: '/hair' },
      { name: 'Skin Services', path: '/skin' },
      { name: 'Makeup Services', path: '/makeup' },
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Resources', path: '/resources' },
      { name: 'Contact', path: '/contact' },
    ],
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src={logo} alt="Sai Salon" className="h-14 w-auto mb-6" />
            <p className="text-cream-dark text-sm leading-relaxed mb-6">
              Redefining Hair, Skin & Makeup in Bangalore. Experience luxury beauty services with personalized care.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/makeover_with_sai"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-cream/10 rounded-full hover:bg-accent transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://www.facebook.com/share/1FdNqvkSfM/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-cream/10 rounded-full hover:bg-accent transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4 className="font-heading font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-cream-dark hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="font-heading font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-cream-dark hover:text-accent transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/submit-testimonial"
                  className="text-cream-dark hover:text-accent transition-colors text-sm"
                >
                  Write a Review
                </Link>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4 className="font-heading font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="tel:08035534990"
                  className="flex items-center gap-3 text-cream-dark hover:text-accent transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  080-3553 4990
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/918123572272"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-cream-dark hover:text-accent transition-colors text-sm"
                >
                  <Phone className="w-4 h-4" />
                  +91 81235 72272
                </a>
              </li>
              <li className="flex items-start gap-3 text-cream-dark text-sm">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>#20, 1st Cross, Sumukha Layout, Abbiah Naidu Studio Road, Chikkalasandra, Bangalore - 61</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-cream/10">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-cream-dark text-sm">
              © {currentYear} Sai Salon. All rights reserved.
            </p>
            <p className="text-cream-dark text-sm">
              Built by{' '}
              <a
                href="https://www.jpworks.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:opacity-80 transition-opacity"
              >
                <span className="font-semibold text-white">JP</span>
                <span className="font-semibold text-accent">works._</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
