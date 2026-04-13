import { motion } from 'motion/react';
import { 
  Dumbbell, 
  Zap, 
  Users, 
  Timer, 
  Bike, 
  Flame 
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const services = [
  {
    title: 'Personal Training',
    description: 'One-on-one sessions with elite trainers to reach your specific goals faster.',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-blue-500'
  },
  {
    title: 'Weight Training',
    description: 'Extensive range of free weights and machines for maximum muscle growth.',
    icon: Dumbbell,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-neon-blue'
  },
  {
    title: 'CrossFit',
    description: 'High-intensity functional movements designed to build strength and conditioning.',
    icon: Zap,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-purple-500'
  },
  {
    title: 'Cardio Training',
    description: 'Modern treadmills, ellipticals and rowers to improve your heart health.',
    icon: Timer,
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1974&auto=format&fit=crop',
    color: 'bg-red-500'
  },
  {
    title: 'Cycling Studio',
    description: 'Immersive indoor cycling classes with high-energy music and lighting.',
    icon: Bike,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-green-500'
  },
  {
    title: 'Sauna & Recovery',
    description: 'Premium recovery facilities to help your muscles heal after intense workouts.',
    icon: Flame,
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop',
    color: 'bg-orange-500'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-neon-blue font-bold uppercase tracking-widest text-xs mb-4 block">
              Our Expertise
            </span>
            <h2 className="font-display text-5xl md:text-7xl uppercase leading-none">
              Elite Fitness <br />
              <span className="text-white/20">Services</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm text-sm leading-relaxed">
            We provide a wide range of fitness solutions tailored to your needs, 
            from beginner-friendly classes to elite athlete training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[450px] overflow-hidden rounded-3xl bg-dark-card border border-white/5"
            >
              {/* Image Background */}
              <div className="absolute inset-0 z-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/20 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300 group-hover:scale-110",
                  service.color
                )}>
                  <service.icon className="text-white w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display uppercase mb-3 group-hover:text-neon-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed mb-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  {service.description}
                </p>
                <button className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2 group/btn">
                  Enroll Now 
                  <div className="w-8 h-px bg-white/20 group-hover/btn:w-12 group-hover/btn:bg-neon-blue transition-all" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
