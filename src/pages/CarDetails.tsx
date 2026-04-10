import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Fuel, Gauge, Calendar, Settings, Palette, Zap, CheckCircle, Phone, MessageSquare } from 'lucide-react';
import { cars } from '../data/cars';

const CarDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'features'>('overview');

  const car = cars.find(c => c.id === id);

  if (!car) {
    return (
      <div className="pt-20 min-h-screen bg-luxury-black flex items-center justify-center">
        <div className="text-center">
          <h1 className="heading-lg text-luxury-white mb-4">Car Not Found</h1>
          <Link to="/inventory" className="btn-primary">
            Browse Inventory
          </Link>
        </div>
      </div>
    );
  }

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % car.images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + car.images.length) % car.images.length);

  const specs = [
    { icon: Calendar, label: 'Year', value: car.year.toString() },
    { icon: Gauge, label: 'Mileage', value: `${car.mileage.toLocaleString()} mi` },
    { icon: Fuel, label: 'Fuel Type', value: car.fuelType },
    { icon: Settings, label: 'Transmission', value: car.transmission },
    { icon: Zap, label: 'Engine', value: car.engine },
    { icon: Zap, label: 'Horsepower', value: `${car.horsepower} hp` },
    { icon: Palette, label: 'Color', value: car.color },
    { icon: CheckCircle, label: 'Condition', value: car.condition },
  ];

  return (
    <div className="pt-20 min-h-screen bg-luxury-black">
      {/* Back Button */}
      <div className="section-padding max-w-7xl mx-auto py-6">
        <Link
          to="/inventory"
          className="inline-flex items-center gap-2 text-luxury-silver hover:text-luxury-gold transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Inventory
        </Link>
      </div>

      {/* Image Gallery */}
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative aspect-[16/10] rounded-2xl overflow-hidden"
          >
            <img
              src={car.images[currentImageIndex]}
              alt={`${car.brand} ${car.model}`}
              className="w-full h-full object-cover"
            />
            {car.images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {car.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentImageIndex ? 'bg-luxury-gold w-6' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </motion.div>

          {/* Car Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            <div className="mb-6">
              <span className={`inline-block px-3 py-1 text-sm font-semibold rounded-full mb-4 ${
                car.condition === 'New' ? 'bg-luxury-gold text-luxury-black' :
                car.condition === 'Certified Pre-Owned' ? 'bg-green-500 text-white' :
                'bg-blue-500 text-white'
              }`}>
                {car.condition}
              </span>
              <h1 className="heading-lg text-luxury-white mb-2">
                {car.brand} {car.model}
              </h1>
              <p className="text-luxury-silver">{car.year} • {car.mileage.toLocaleString()} miles</p>
            </div>

            <div className="text-4xl font-bold text-luxury-gold mb-8">
              ${car.price.toLocaleString()}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="tel:+1234567890"
                className="btn-primary flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Call Dealer
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                WhatsApp
              </a>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-2 gap-4">
              {specs.slice(0, 4).map((spec) => (
                <div key={spec.label} className="flex items-center gap-3 p-4 glass rounded-xl">
                  <spec.icon className="w-5 h-5 text-luxury-gold" />
                  <div>
                    <p className="text-luxury-silver text-xs">{spec.label}</p>
                    <p className="text-luxury-white font-semibold">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <div className="mt-12">
          <div className="flex gap-8 border-b border-white/10 mb-8">
            {(['overview', 'specs', 'features'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-lg font-medium capitalize transition-colors ${
                  activeTab === tab ? 'text-luxury-gold border-b-2 border-luxury-gold' : 'text-luxury-silver hover:text-luxury-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="max-w-3xl">
                <h3 className="text-2xl font-display font-semibold text-luxury-white mb-4">Description</h3>
                <p className="text-luxury-silver leading-relaxed mb-8">{car.description}</p>
                
                <h3 className="text-2xl font-display font-semibold text-luxury-white mb-4">Key Features</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {car.features.slice(0, 6).map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                      <span className="text-luxury-silver">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {specs.map((spec) => (
                  <div key={spec.label} className="glass p-6 rounded-xl">
                    <spec.icon className="w-8 h-8 text-luxury-gold mb-4" />
                    <p className="text-luxury-silver text-sm mb-1">{spec.label}</p>
                    <p className="text-luxury-white text-lg font-semibold">{spec.value}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {car.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 p-4 glass rounded-xl">
                    <CheckCircle className="w-5 h-5 text-luxury-gold flex-shrink-0" />
                    <span className="text-luxury-silver">{feature}</span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 glass p-8 rounded-2xl text-center">
          <h3 className="text-2xl font-display font-semibold text-luxury-white mb-4">
            Interested in this {car.brand} {car.model}?
          </h3>
          <p className="text-luxury-silver mb-6 max-w-2xl mx-auto">
            Contact our team to schedule a test drive or learn more about financing options.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-primary">
              Schedule Test Drive
            </Link>
            <Link to="/financing" className="btn-secondary">
              Explore Financing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
