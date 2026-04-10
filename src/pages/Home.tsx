import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Star, Shield, Clock, Award } from 'lucide-react';
import { cars } from '../data/cars';

const heroSlides = [
  {
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=1920',
    title: 'Find Your Dream Car Today',
    subtitle: 'Premium luxury vehicles curated for the discerning driver',
  },
  {
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920',
    title: 'Experience Performance',
    subtitle: 'World-class sports cars and supercars await',
  },
  {
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920',
    title: 'Luxury SUVs & Sedans',
    subtitle: 'Spacious elegance for every journey',
  },
];

const brands = [
  { name: 'Mercedes-Benz', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Mercedes-Logo.svg/1200px-Mercedes-Logo.svg.png' },
  { name: 'BMW', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/BMW_logo_%28gray%29.svg/2048px-BMW_logo_%28gray%29.svg.png' },
  { name: 'Porsche', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Porsche_logo.svg/1200px-Porsche_logo.svg.png' },
  { name: 'Audi', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Audi-Logo_2016.svg/2560px-Audi-Logo_2016.svg.png' },
  { name: 'Range Rover', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/6/6e/Land_Rover_logo.svg/1200px-Land_Rover_logo.svg.png' },
  { name: 'Lamborghini', logo: 'https://upload.wikimedia.org/wikipedia/en/thumb/d/db/Lamborghini_Logo.svg/1200px-Lamborghini_Logo.svg.png' },
];

const testimonials = [
  {
    name: 'Michael Chen',
    role: 'Business Executive',
    content: 'Premium Motors made my car buying experience exceptional. The team\'s expertise and professionalism are unmatched.',
    rating: 5,
  },
  {
    name: 'Sarah Williams',
    role: 'Entrepreneur',
    content: 'Found my dream Porsche here. The financing options were flexible and the entire process was seamless.',
    rating: 5,
  },
  {
    name: 'James Anderson',
    role: 'Collector',
    content: 'The quality of their inventory is outstanding. Every car is meticulously maintained and presented.',
    rating: 5,
  },
];

const features = [
  {
    icon: Shield,
    title: 'Certified Vehicles',
    description: 'Every car undergoes rigorous inspection',
  },
  {
    icon: Clock,
    title: 'Fast Delivery',
    description: 'Quick nationwide shipping available',
  },
  {
    icon: Award,
    title: 'Best Prices',
    description: 'Competitive pricing guaranteed',
  },
];

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  return (
    <div>
      {/* Hero Slider */}
      <section className="relative h-screen">
        {heroSlides.map((slide, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: index === currentSlide ? 1 : 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/50 to-transparent" />
          </motion.div>
        ))}

        <div className="relative h-full flex items-center section-padding max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <motion.h1
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="heading-xl text-luxury-white mb-6"
            >
              {heroSlides[currentSlide].title}
            </motion.h1>
            <motion.p
              key={`sub-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-luxury-silver mb-8"
            >
              {heroSlides[currentSlide].subtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/inventory" className="btn-primary flex items-center justify-center gap-2">
                Browse Inventory
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/contact" className="btn-secondary flex items-center justify-center">
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
          <button
            onClick={prevSlide}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-luxury-white" />
          </button>
          <div className="flex gap-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide ? 'bg-luxury-gold w-8' : 'bg-white/30'
                }`}
              />
            ))}
          </div>
          <button
            onClick={nextSlide}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-luxury-white" />
          </button>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-md text-luxury-white mb-4">Premium Brands</h2>
            <p className="text-luxury-silver">We feature the world\'s finest automotive manufacturers</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {brands.map((brand, index) => (
              <motion.div
                key={brand.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-center p-4 grayscale hover:grayscale-0 transition-all duration-300"
              >
                <img
                  src={brand.logo}
                  alt={brand.name}
                  className="h-12 object-contain opacity-60 hover:opacity-100 transition-opacity"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Cars */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
          >
            <div>
              <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
                Featured Inventory
              </span>
              <h2 className="heading-lg text-luxury-white mt-2">Handpicked Selection</h2>
            </div>
            <Link
              to="/inventory"
              className="mt-4 md:mt-0 text-luxury-gold hover:text-luxury-gold-light flex items-center gap-2 transition-colors"
            >
              View All Cars
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.slice(0, 3).map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="card-luxury group"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <img
                    src={car.images[0]}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-luxury-gold text-luxury-black text-xs font-semibold rounded-full">
                      {car.condition}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-semibold text-luxury-white mb-2">
                    {car.brand} {car.model}
                  </h3>
                  <p className="text-luxury-silver text-sm mb-4">{car.year} • {car.mileage.toLocaleString()} miles</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-luxury-gold">
                      ${car.price.toLocaleString()}
                    </span>
                    <Link
                      to={`/car/${car.id}`}
                      className="text-luxury-white hover:text-luxury-gold flex items-center gap-1 text-sm transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 glass rounded-2xl"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-luxury-gold/10 rounded-full flex items-center justify-center">
                  <feature.icon className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="text-xl font-display font-semibold text-luxury-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-luxury-silver">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Testimonials
            </span>
            <h2 className="heading-lg text-luxury-white mt-2">What Our Clients Say</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-2xl"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-luxury-gold text-luxury-gold" />
                  ))}
                </div>
                <p className="text-luxury-silver mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="text-luxury-white font-semibold">{testimonial.name}</p>
                  <p className="text-luxury-silver text-sm">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-gold/20 to-luxury-gold-light/20" />
        <div className="section-padding max-w-7xl mx-auto relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="heading-lg text-luxury-white mb-4">
              Ready to Find Your Perfect Car?
            </h2>
            <p className="text-luxury-silver text-xl mb-8 max-w-2xl mx-auto">
              Browse our exclusive collection or get in touch with our team of experts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/inventory" className="btn-primary">
                View All Inventory
              </Link>
              <Link to="/contact" className="btn-secondary">
                Schedule a Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
