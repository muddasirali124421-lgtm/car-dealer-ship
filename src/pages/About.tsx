import { motion } from 'framer-motion';
import { Award, Users, Clock, Target, ChevronRight } from 'lucide-react';

const stats = [
  { value: '25+', label: 'Years Experience' },
  { value: '10K+', label: 'Cars Sold' },
  { value: '98%', label: 'Customer Satisfaction' },
  { value: '50+', label: 'Team Members' },
];

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards in every aspect of our business, from vehicle selection to customer service.',
  },
  {
    icon: Users,
    title: 'Integrity',
    description: 'Transparency and honesty form the foundation of our relationships with clients and partners.',
  },
  {
    icon: Clock,
    title: 'Reliability',
    description: 'Count on us for consistent, dependable service that exceeds expectations every time.',
  },
  {
    icon: Target,
    title: 'Innovation',
    description: 'We continuously evolve to bring you the latest automotive technology and buying experience.',
  },
];

const team = [
  {
    name: 'Alexander Mitchell',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
  },
  {
    name: 'Sarah Chen',
    role: 'Sales Director',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
  },
  {
    name: 'Michael Torres',
    role: 'Head of Finance',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
  },
  {
    name: 'Emily Watson',
    role: 'Customer Relations',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
  },
];

const milestones = [
  { year: '1995', event: 'Premium Motors founded' },
  { year: '2005', event: 'Expanded to luxury imports' },
  { year: '2015', event: 'Opened state-of-the-art showroom' },
  { year: '2020', event: 'Launched digital buying platform' },
  { year: '2024', event: 'Celebrated 10,000th sale' },
];

const About = () => {
  return (
    <div className="pt-20 min-h-screen bg-luxury-black">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/70 to-luxury-black/30" />
        <div className="relative section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              About Us
            </span>
            <h1 className="heading-xl text-luxury-white mt-4 mb-6">
              Redefining Luxury<br />Car Ownership
            </h1>
            <p className="text-xl text-luxury-silver max-w-2xl">
              For over 25 years, Premium Motors has been the trusted destination for discerning drivers seeking exceptional vehicles and unparalleled service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-luxury-gold mb-2">
                  {stat.value}
                </div>
                <div className="text-luxury-silver">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
                Our Story
              </span>
              <h2 className="heading-lg text-luxury-white mt-4 mb-6">
                A Legacy of Excellence
              </h2>
              <div className="space-y-4 text-luxury-silver">
                <p>
                  Founded in 1995 by Alexander Mitchell, Premium Motors began as a small family dealership with a simple mission: to provide extraordinary vehicles with extraordinary service.
                </p>
                <p>
                  What started as a modest showroom has grown into one of the region's premier luxury automotive destinations, spanning 50,000 square feet of meticulously curated inventory.
                </p>
                <p>
                  Today, we continue Alexander's vision, combining traditional values of trust and integrity with cutting-edge technology to deliver an unmatched car buying experience.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800"
                  alt="Our Showroom"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 glass p-6 rounded-xl max-w-xs">
                <p className="text-luxury-white font-semibold mb-1">Our Philosophy</p>
                <p className="text-luxury-silver text-sm">
                  "Every customer deserves the best vehicle for their lifestyle and budget."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Our Journey
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">Milestones</h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-luxury-gold via-luxury-gold/50 to-transparent hidden md:block" />
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  <div className="flex-1 text-right hidden md:block">
                    {index % 2 === 0 && (
                      <>
                        <p className="text-3xl font-display font-bold text-luxury-gold">{milestone.year}</p>
                        <p className="text-luxury-silver">{milestone.event}</p>
                      </>
                    )}
                  </div>
                  <div className="w-4 h-4 rounded-full bg-luxury-gold flex-shrink-0 hidden md:block" />
                  <div className="flex-1 md:text-left">
                    <p className="text-3xl font-display font-bold text-luxury-gold md:hidden">{milestone.year}</p>
                    <p className="text-luxury-white font-semibold md:hidden">{milestone.event}</p>
                    {index % 2 !== 0 && (
                      <>
                        <p className="text-3xl font-display font-bold text-luxury-gold hidden md:block">{milestone.year}</p>
                        <p className="text-luxury-silver hidden md:block">{milestone.event}</p>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              What We Stand For
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">Our Core Values</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-2xl text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-luxury-gold/10 rounded-full flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="text-xl font-display font-semibold text-luxury-white mb-3">
                  {value.title}
                </h3>
                <p className="text-luxury-silver text-sm">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              The Experts
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">Meet Our Team</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent" />
                </div>
                <h3 className="text-xl font-semibold text-luxury-white">{member.name}</h3>
                <p className="text-luxury-gold">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-2xl text-center"
          >
            <h2 className="heading-md text-luxury-white mb-4">
              Ready to Experience Premium Motors?
            </h2>
            <p className="text-luxury-silver mb-8 max-w-2xl mx-auto">
              Visit our showroom today and let our team help you find your perfect vehicle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                Schedule a Visit
                <ChevronRight className="w-5 h-5" />
              </a>
              <a href="/inventory" className="btn-secondary inline-flex items-center justify-center">
                Browse Inventory
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;
