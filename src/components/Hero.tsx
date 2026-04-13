import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-bg via-dark-bg/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-xs font-bold uppercase tracking-widest mb-6">
              Ignite Your Potential
            </span>
            <h1 className="font-display text-6xl md:text-8xl lg:text-9xl leading-[0.9] uppercase mb-8">
              Transform <br />
              <span className="text-neon-blue">Yourself</span> <br />
              At Ignite
            </h1>
            <p className="text-white/60 text-lg md:text-xl max-w-xl mb-10 font-light leading-relaxed">
              Experience the ultimate fitness journey with world-class equipment, 
              expert trainers, and a community that pushes you to be your absolute best.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="bg-neon-blue text-dark-bg px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center gap-2 group neon-glow">
                Join Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/5 backdrop-blur-md border border-white/10 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2 group">
                <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-neon-blue group-hover:text-dark-bg transition-colors">
                  <Play className="w-3 h-3 fill-current" />
                </div>
                Book Trial
              </button>
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-20 border-t border-white/10 pt-10"
          >
            <div>
              <div className="text-3xl font-display text-neon-blue mb-1">5.0</div>
              <div className="text-xs uppercase tracking-widest text-white/40">Google Rating</div>
            </div>
            <div>
              <div className="text-3xl font-display text-neon-blue mb-1">24/7</div>
              <div className="text-xs uppercase tracking-widest text-white/40">Access Available</div>
            </div>
            <div className="col-span-2 md:col-span-1">
              <div className="text-3xl font-display text-neon-blue mb-1">12 AM</div>
              <div className="text-xs uppercase tracking-widest text-white/40">Open Till Midnight</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 right-10 hidden lg:block">
        <div className="relative">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-40 h-40 border border-white/10 rounded-full flex items-center justify-center"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/20 whitespace-nowrap">
                • ELITE PERFORMANCE • ELITE PERFORMANCE •
              </span>
            </div>
          </motion.div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Dumbbell className="w-8 h-8 text-neon-blue opacity-50" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Dumbbell({ className }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m6.5 6.5 11 11" />
      <path d="m21 21-1-1" />
      <path d="m3 3 1 1" />
      <path d="m18 22 4-4" />
      <path d="m2 6 4-4" />
      <path d="m3 10 7-7" />
      <path d="m14 21 7-7" />
    </svg>
  );
}
