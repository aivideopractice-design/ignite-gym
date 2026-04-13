import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const trainers = [
  {
    name: 'Alex Rivera',
    role: 'Head Coach / CrossFit',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop',
  },
  {
    name: 'Sarah Chen',
    role: 'Yoga & Mobility',
    image: 'https://images.unsplash.com/photo-1518611012118-296172062dd2?q=80&w=2070&auto=format&fit=crop',
  },
  {
    name: 'Marcus Thorne',
    role: 'Bodybuilding Expert',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
  }
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                alt="Gym Interior"
                className="w-full aspect-[4/5] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-10 -right-10 z-20 bg-neon-blue p-8 rounded-3xl text-dark-bg neon-glow hidden md:block">
              <div className="text-5xl font-display leading-none mb-1">10+</div>
              <div className="text-xs font-bold uppercase tracking-widest opacity-70">Years of Excellence</div>
            </div>
            {/* Decorative Background */}
            <div className="absolute -top-10 -left-10 w-full h-full border-2 border-neon-blue/20 rounded-3xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-neon-blue font-bold uppercase tracking-widest text-xs mb-4 block">
              Who We Are
            </span>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-none mb-8">
              More Than Just <br />
              <span className="text-white/20">A Gym</span>
            </h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              At Ignite Fitness Club, we believe that fitness is a lifestyle, not a chore. 
              Our mission is to provide a high-energy environment where everyone, from 
              beginners to pros, can push their limits and achieve their dreams.
            </p>

            <div className="space-y-4 mb-10">
              {[
                'State-of-the-art equipment from top brands',
                'Certified trainers with years of experience',
                'Diverse range of classes for all levels',
                'Supportive and motivating community'
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="text-neon-blue w-5 h-5" />
                  <span className="text-white/80 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="border border-white/20 text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest hover:bg-white hover:text-dark-bg transition-all">
              Learn Our Story
            </button>
          </motion.div>
        </div>

        {/* Trainers Section */}
        <div>
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">Meet Our <span className="text-neon-blue">Experts</span></h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Our trainers are more than just coaches—they are your partners in transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trainers.map((trainer, index) => (
              <motion.div
                key={trainer.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-3xl bg-dark-card border border-white/5"
              >
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src={trainer.image}
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-display uppercase mb-1">{trainer.name}</h3>
                  <p className="text-neon-blue text-xs font-bold uppercase tracking-widest">{trainer.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
