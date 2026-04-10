import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Visit Us',
      details: ['123 Luxury Avenue', 'Beverly Hills, CA 90210'],
    },
    {
      icon: Phone,
      title: 'Call Us',
      details: ['+1 (234) 567-890', '+1 (234) 567-891'],
    },
    {
      icon: Mail,
      title: 'Email Us',
      details: ['info@premiummotors.com', 'sales@premiummotors.com'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      details: ['Mon - Sat: 9:00 AM - 8:00 PM', 'Sunday: 11:00 AM - 5:00 PM'],
    },
  ];

  return (
    <div className="pt-20 min-h-screen bg-luxury-black">
      {/* Hero */}
      <div className="bg-luxury-dark border-b border-white/10">
        <div className="section-padding max-w-7xl mx-auto py-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Get In Touch
            </span>
            <h1 className="heading-lg text-luxury-white mt-4 mb-4">Contact Us</h1>
            <p className="text-luxury-silver text-xl max-w-2xl">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="section-padding max-w-7xl mx-auto py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass p-8 rounded-2xl">
              <h2 className="text-2xl font-display font-semibold text-luxury-white mb-6">
                Send Us a Message
              </h2>

              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-green-500/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-luxury-white mb-2">Message Sent!</h3>
                  <p className="text-luxury-silver">We'll get back to you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-luxury-silver text-sm mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white placeholder-luxury-silver focus:outline-none focus:border-luxury-gold"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-luxury-silver text-sm mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white placeholder-luxury-silver focus:outline-none focus:border-luxury-gold"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-luxury-silver text-sm mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white placeholder-luxury-silver focus:outline-none focus:border-luxury-gold"
                        placeholder="+1 (234) 567-890"
                      />
                    </div>
                    <div>
                      <label className="block text-luxury-silver text-sm mb-2">Subject *</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white focus:outline-none focus:border-luxury-gold appearance-none"
                      >
                        <option value="">Select a subject</option>
                        <option value="general">General Inquiry</option>
                        <option value="sales">Vehicle Sales</option>
                        <option value="service">Service & Maintenance</option>
                        <option value="financing">Financing Options</option>
                        <option value="test-drive">Schedule Test Drive</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-luxury-silver text-sm mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white placeholder-luxury-silver focus:outline-none focus:border-luxury-gold resize-none"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Quick WhatsApp */}
            <div className="mt-6 glass p-6 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-6 h-6 text-green-500" />
                </div>
                <div className="flex-1">
                  <h3 className="text-luxury-white font-semibold">Prefer WhatsApp?</h3>
                  <p className="text-luxury-silver text-sm">Get instant responses on your phone</p>
                </div>
                <a
                  href="https://wa.me/1234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-green-500 text-white rounded-xl font-semibold hover:bg-green-600 transition-colors"
                >
                  Chat Now
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="glass p-6 rounded-xl"
                >
                  <div className="w-12 h-12 bg-luxury-gold/10 rounded-full flex items-center justify-center mb-4">
                    <info.icon className="w-6 h-6 text-luxury-gold" />
                  </div>
                  <h3 className="text-lg font-semibold text-luxury-white mb-2">{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-luxury-silver text-sm">{detail}</p>
                  ))}
                </motion.div>
              ))}
            </div>

            {/* Map */}
            <div className="glass p-2 rounded-2xl overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.7152203632925!2d-118.4005183!3d34.0736204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d14723%3A0xd791a6532b151389!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1635959567400!5m2!1sen!2sus"
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: '12px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Premium Motors Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
