import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const galleryImages = [
  'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1975&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2069&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop',
];

const testimonials = [
  {
    name: 'James Wilson',
    role: 'Member for 2 years',
    content: 'The atmosphere at Ignite is unmatched. The trainers actually care about your progress and the equipment is always top-notch.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Elena Rodriguez',
    role: 'CrossFit Athlete',
    content: 'Found my second home here. The community is so supportive, and I have seen incredible transformations in my strength and endurance.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'David Smith',
    role: 'Business Professional',
    content: 'The 24/7 access and the recovery facilities are perfect for my busy schedule. Best investment I have made for my health.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function GalleryAndTestimonials() {
  return (
    <section id="gallery" className="py-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        {/* Gallery */}
        <div className="mb-32">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-neon-blue font-bold uppercase tracking-widest text-xs mb-4 block">
                Visual Tour
              </span>
              <h2 className="font-display text-5xl md:text-7xl uppercase leading-none">
                Inside The <br />
                <span className="text-white/20">Powerhouse</span>
              </h2>
            </div>
            <button className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/20 pb-1 hover:text-neon-blue hover:border-neon-blue transition-all">
              View All Photos
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  "relative overflow-hidden rounded-2xl group cursor-pointer",
                  index === 0 && "col-span-2 row-span-2",
                  index === 3 && "md:col-span-2"
                )}
              >
                <img
                  src={img}
                  alt={`Gallery ${index}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 aspect-square"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-neon-blue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Testimonials */}
        <div id="testimonials">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl md:text-6xl uppercase mb-4">What Our <span className="text-neon-blue">Members</span> Say</h2>
            <p className="text-white/40 max-w-xl mx-auto">
              Real stories from real people who transformed their lives at Ignite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-dark-card p-10 rounded-[40px] border border-white/5 relative group"
              >
                <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-neon-blue/10 transition-colors" />
                
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-neon-blue text-neon-blue" />
                  ))}
                </div>

                <p className="text-white/80 text-lg mb-8 italic leading-relaxed">
                  "{t.content}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-12 h-12 rounded-full object-cover border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-white/40 uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
