import { motion } from 'motion/react';
import { Check, Zap } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const plans = [
  {
    name: 'Monthly',
    price: '$49',
    period: '/month',
    features: [
      'Access to all gym equipment',
      'Locker room & showers',
      'Free initial assessment',
      '2 Guest passes per month',
      'Standard opening hours'
    ],
    highlight: false
  },
  {
    name: 'Quarterly',
    price: '$129',
    period: '/3 months',
    features: [
      'All Monthly features',
      '1 Personal training session',
      'Access to all group classes',
      'Nutritional guide',
      '10% Discount on supplements'
    ],
    highlight: true,
    badge: 'Most Popular'
  },
  {
    name: 'Yearly',
    price: '$399',
    period: '/year',
    features: [
      'All Quarterly features',
      '5 Personal training sessions',
      '24/7 VIP Access',
      'Free gym t-shirt & bottle',
      'Priority booking for events'
    ],
    highlight: false
  }
];

export default function Membership() {
  return (
    <section id="membership" className="py-24 bg-dark-bg relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-neon-blue font-bold uppercase tracking-widest text-xs mb-4 block">
            Pricing Plans
          </span>
          <h2 className="font-display text-5xl md:text-7xl uppercase leading-none mb-6">
            Choose Your <br />
            <span className="text-white/20">Transformation</span>
          </h2>
          <p className="text-white/40 max-w-xl mx-auto">
            Flexible plans designed to fit your lifestyle and fitness goals. 
            No hidden fees, just results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={cn(
                "relative p-10 rounded-[40px] border transition-all duration-500 flex flex-col",
                plan.highlight 
                  ? "bg-dark-card border-neon-blue neon-glow scale-105 z-10" 
                  : "bg-dark-card/50 border-white/10 hover:border-white/20"
              )}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-neon-blue text-dark-bg px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                  {plan.badge}
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-display uppercase text-white/60 mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-display text-white">{plan.price}</span>
                  <span className="text-white/40 text-sm">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className={cn(
                      "mt-1 w-4 h-4 rounded-full flex items-center justify-center shrink-0",
                      plan.highlight ? "bg-neon-blue" : "bg-white/10"
                    )}>
                      <Check className={cn("w-2.5 h-2.5", plan.highlight ? "text-dark-bg" : "text-white")} />
                    </div>
                    <span className="text-sm text-white/70 leading-tight">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 rounded-2xl font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 group",
                plan.highlight 
                  ? "bg-neon-blue text-dark-bg hover:bg-white" 
                  : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
              )}>
                Join Now <Zap className="w-4 h-4 group-hover:scale-125 transition-transform" />
              </button>
            </motion.div>
          ))}
        </div>

        {/* CTA Strip */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-24 bg-gradient-to-r from-neon-blue to-blue-600 p-1 rounded-[40px]"
        >
          <div className="bg-dark-bg rounded-[38px] p-12 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-display uppercase mb-2">Ready to start your journey?</h3>
              <p className="text-white/60">Get a free 3-day trial pass and experience Ignite Fitness today.</p>
            </div>
            <button className="bg-neon-blue text-dark-bg px-10 py-5 rounded-full font-bold uppercase tracking-widest hover:bg-white transition-all neon-glow whitespace-nowrap">
              Get Free Trial
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
