import { motion } from 'motion/react';
import { Phone, MessageCircle, Zap } from 'lucide-react';

export default function StickyActions() {
  return (
    <div className="fixed bottom-8 right-8 z-40 flex flex-col gap-4">
      <motion.a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors"
      >
        <MessageCircle className="w-6 h-6" />
      </motion.a>

      <motion.a
        href="tel:+15551234567"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-14 h-14 bg-neon-blue text-dark-bg rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors"
      >
        <Phone className="w-6 h-6" />
      </motion.a>

      <motion.a
        href="#membership"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="hidden md:flex bg-neon-blue text-dark-bg px-6 py-3 rounded-full font-bold uppercase tracking-widest shadow-lg items-center gap-2 hover:bg-white transition-all neon-glow"
      >
        <Zap className="w-4 h-4" />
        Join Now
      </motion.a>
    </div>
  );
}
