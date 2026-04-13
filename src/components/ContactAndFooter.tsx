import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Calculator,
  Instagram,
  Facebook,
  Twitter,
  Youtube
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

export default function ContactAndFooter() {
  const [bmi, setBmi] = useState<number | null>(null);
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  const calculateBMI = (e: FormEvent) => {
    e.preventDefault();
    if (weight && height) {
      const h = parseFloat(height) / 100;
      const w = parseFloat(weight);
      const result = w / (h * h);
      setBmi(parseFloat(result.toFixed(1)));
    }
  };

  const getBMICategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-blue-400' };
    if (val < 25) return { label: 'Healthy', color: 'text-green-400' };
    if (val < 30) return { label: 'Overweight', color: 'text-yellow-400' };
    return { label: 'Obese', color: 'text-red-400' };
  };

  return (
    <section id="contact" className="pt-24 bg-dark-bg">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Contact Info & BMI */}
          <div>
            <div className="mb-12">
              <h2 className="font-display text-5xl md:text-7xl uppercase leading-none mb-8">
                Let's Get <br />
                <span className="text-neon-blue">Started</span>
              </h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-neon-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Our Location</h4>
                    <p className="text-white/60 text-sm">123 Fitness Avenue, Muscle District, NY 10001</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Phone className="text-neon-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Call Us</h4>
                    <p className="text-white/60 text-sm">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <Clock className="text-neon-blue w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">Working Hours</h4>
                    <p className="text-white/60 text-sm">Mon - Sat: 5:00 AM - 12:00 AM</p>
                    <p className="text-white/60 text-sm">Sun: 8:00 AM - 8:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BMI Calculator */}
            <div className="bg-dark-card p-8 rounded-[40px] border border-white/5">
              <div className="flex items-center gap-3 mb-6">
                <Calculator className="text-neon-blue w-6 h-6" />
                <h3 className="text-xl font-display uppercase">BMI Calculator</h3>
              </div>
              <form onSubmit={calculateBMI} className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Weight (kg)</label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    placeholder="70"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Height (cm)</label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="175"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-neon-blue outline-none transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="col-span-2 bg-neon-blue text-dark-bg py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-white transition-all"
                >
                  Calculate Now
                </button>
              </form>

              {bmi !== null && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center p-6 bg-white/5 rounded-2xl border border-white/10"
                >
                  <div className="text-sm text-white/60 mb-1">Your BMI is</div>
                  <div className="text-4xl font-display text-neon-blue mb-2">{bmi}</div>
                  <div className={cn("text-sm font-bold uppercase tracking-widest", getBMICategory(bmi).color)}>
                    {getBMICategory(bmi).label}
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-dark-card p-10 rounded-[40px] border border-white/5">
            <h3 className="text-2xl font-display uppercase mb-8">Send Us A Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-neon-blue outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-neon-blue outline-none transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-neon-blue outline-none transition-colors appearance-none">
                  <option className="bg-dark-bg">Membership Inquiry</option>
                  <option className="bg-dark-bg">Personal Training</option>
                  <option className="bg-dark-bg">Free Trial Pass</option>
                  <option className="bg-dark-bg">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Message</label>
                <textarea
                  rows={4}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-neon-blue outline-none transition-colors resize-none"
                />
              </div>
              <button className="w-full bg-neon-blue text-dark-bg py-5 rounded-2xl font-bold uppercase tracking-widest hover:bg-white transition-all flex items-center justify-center gap-2 group neon-glow">
                Send Message <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="border-t border-white/10 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 lg:col-span-1">
              <a href="#" className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-neon-blue rounded flex items-center justify-center">
                  <Calculator className="text-dark-bg w-5 h-5" />
                </div>
                <span className="font-display text-xl tracking-tighter uppercase">
                  Ignite<span className="text-neon-blue">Fitness</span>
                </span>
              </a>
              <p className="text-white/40 text-sm leading-relaxed mb-6">
                The ultimate destination for fitness enthusiasts. We provide the tools, 
                environment, and expertise to help you reach your peak performance.
              </p>
              <div className="flex gap-4">
                {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-neon-blue hover:border-neon-blue transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-display uppercase text-white mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {['Home', 'About Us', 'Services', 'Membership', 'Gallery'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/40 text-sm hover:text-neon-blue transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display uppercase text-white mb-6">Support</h4>
              <ul className="space-y-4">
                {['FAQ', 'Privacy Policy', 'Terms of Service', 'Contact Support', 'Careers'].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-white/40 text-sm hover:text-neon-blue transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-display uppercase text-white mb-6">Newsletter</h4>
              <p className="text-white/40 text-sm mb-6">Subscribe to get the latest workout tips and club updates.</p>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-neon-blue outline-none transition-colors"
                />
                <button className="absolute right-2 top-2 bottom-2 bg-neon-blue text-dark-bg px-4 rounded-lg font-bold hover:bg-white transition-colors">
                  Join
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/20 text-xs uppercase tracking-widest">
              © 2026 Ignite Fitness Club. All Rights Reserved.
            </p>
            <p className="text-white/20 text-xs uppercase tracking-widest">
              Designed for Elite Performance
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
