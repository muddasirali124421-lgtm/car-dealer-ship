import { motion } from 'framer-motion';
import { Car } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-luxury-black flex items-center justify-center z-50">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-32 h-32 rounded-full border-4 border-luxury-gold/20 border-t-luxury-gold"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Car className="w-12 h-12 text-luxury-gold" />
            </div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="heading-lg text-luxury-white mb-4"
        >
          Premium Motors
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-luxury-silver text-sm tracking-widest uppercase"
        >
          Loading Experience...
        </motion.p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-0.5 bg-gradient-to-r from-transparent via-luxury-gold to-transparent mx-auto mt-8"
        />
      </div>
    </div>
  );
};

export default LoadingScreen;
