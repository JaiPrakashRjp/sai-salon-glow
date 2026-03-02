import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Tag, Phone, MessageCircle } from 'lucide-react';

const OfferDrawer = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating tab */}
      <motion.button
        initial={{ x: 10, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        onClick={() => setIsOpen(true)}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 flex items-center gap-1.5 bg-accent text-white px-2.5 py-4 rounded-l-xl shadow-lg hover:bg-salon-red-dark transition-colors"
        aria-label="View special offers"
      >
        <Tag className="w-4 h-4" />
        <span className="text-[10px] font-bold tracking-wider uppercase [writing-mode:vertical-lr] rotate-180">
          Offers
        </span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50"
              onClick={() => setIsOpen(false)}
            />

            {/* Frosted glass panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 h-full w-[340px] max-w-[88vw] z-50 bg-black/40 backdrop-blur-2xl border-l border-white/10 flex flex-col"
            >
              {/* Close */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-5 z-10 p-1.5 rounded-full text-white/40 hover:text-white/80 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Content */}
              <div className="flex-1 flex flex-col justify-center px-8">
                {/* Label */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-8 h-[1px] bg-gold/50" />
                    <span className="text-gold/70 text-[10px] tracking-[0.3em] uppercase font-medium">Special Offer</span>
                  </div>
                </motion.div>

                {/* Offer content */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <h3 className="font-heading text-white/90 text-2xl font-bold leading-tight mb-1">
                    Buy De-Tan & Get
                  </h3>
                  <p className="text-white/40 text-base mb-6">
                    Haircut + Beard Trim
                  </p>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-white/30 text-sm font-light">at just</span>
                    <span className="font-heading text-gold text-5xl font-bold">₹99</span>
                  </div>

                  {/* Divider */}
                  <div className="w-12 h-[1px] bg-white/10 mb-6" />

                  {/* Package includes */}
                  <p className="text-white/25 text-[10px] tracking-[0.2em] uppercase mb-3">Package Includes</p>
                  <div className="space-y-3 mb-10">
                    {['Face De-Tan Treatment', 'Stylish Haircut', 'Beard Trimming & Shaping'].map((item) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="w-1 h-1 rounded-full bg-gold/60" />
                        <span className="text-white/40 text-sm font-light">{item}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTAs */}
                  <div className="space-y-3">
                    <a
                      href="tel:08035534990"
                      className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-gold text-primary text-xs font-semibold tracking-[0.15em] uppercase rounded-lg hover:bg-gold-light hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call to Book
                    </a>
                    <a
                      href="https://wa.me/918123572272?text=Hi%2C%20I%27m%20interested%20in%20the%20De-Tan%20%2B%20Haircut%20offer%20%40%20%E2%82%B999"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2.5 w-full py-3.5 bg-[#25D366]/15 border border-[#25D366]/25 text-[#25D366] text-xs font-semibold tracking-[0.15em] uppercase rounded-lg hover:bg-[#25D366]/25 transition-all"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>

                  <p className="text-white/15 text-[9px] mt-5 text-center tracking-wide">
                    *For men. Cannot be combined with other offers.
                  </p>
                </motion.div>
              </div>

              {/* Footer */}
              <div className="px-8 py-5">
                <div className="flex items-center justify-center gap-3">
                  <span className="w-6 h-[1px] bg-white/10" />
                  <span className="text-white/15 text-[9px] tracking-[0.3em] uppercase">Sai Salon</span>
                  <span className="w-6 h-[1px] bg-white/10" />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default OfferDrawer;
