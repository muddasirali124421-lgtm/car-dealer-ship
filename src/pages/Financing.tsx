import { useState } from 'react';
import { motion } from 'framer-motion';
import { Percent, Clock, CheckCircle, ArrowRight, PiggyBank, Shield } from 'lucide-react';

const Financing = () => {
  const [loanAmount, setLoanAmount] = useState(100000);
  const [downPayment, setDownPayment] = useState(20000);
  const [interestRate, setInterestRate] = useState(4.5);
  const [loanTerm, setLoanTerm] = useState(60);

  const principal = loanAmount - downPayment;
  const monthlyRate = interestRate / 100 / 12;
  const numberOfPayments = loanTerm;
  const monthlyPayment =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
    (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
  const totalPayment = monthlyPayment * numberOfPayments;
  const totalInterest = totalPayment - principal;

  const benefits = [
    {
      icon: Percent,
      title: 'Competitive Rates',
      description: 'Starting from 2.99% APR for qualified buyers',
    },
    {
      icon: Clock,
      title: 'Fast Approval',
      description: 'Get pre-approved in minutes, not days',
    },
    {
      icon: Shield,
      title: 'Flexible Terms',
      description: 'Choose from 24 to 84 month terms',
    },
    {
      icon: PiggyBank,
      title: 'No Hidden Fees',
      description: 'Transparent pricing with no surprises',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Apply Online',
      description: 'Fill out our secure online application in just minutes',
    },
    {
      number: '02',
      title: 'Get Approved',
      description: 'Receive your financing decision quickly',
    },
    {
      number: '03',
      title: 'Choose Your Car',
      description: 'Browse our inventory with your approved budget',
    },
    {
      number: '04',
      title: 'Drive Away',
      description: 'Complete the paperwork and drive home happy',
    },
  ];

  const lenders = [
    'Chase Auto',
    'Bank of America',
    'Wells Fargo',
    'Capital One',
    'Ally Financial',
    'TD Auto Finance',
  ];

  return (
    <div className="pt-20 min-h-screen bg-luxury-black">
      {/* Hero */}
      <div className="relative h-[50vh] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1920)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-transparent" />
        <div className="relative section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Financing Solutions
            </span>
            <h1 className="heading-xl text-luxury-white mt-4 mb-6">
              Drive Your Dream<br />Car Today
            </h1>
            <p className="text-xl text-luxury-silver max-w-xl">
              Flexible financing options tailored to your needs. Competitive rates, quick approval, and personalized service.
            </p>
          </motion.div>
        </div>
      </div>

      {/* EMI Calculator */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Plan Your Purchase
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">EMI Calculator</h2>
            <p className="text-luxury-silver mt-2">Estimate your monthly payments</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Calculator Inputs */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl space-y-6"
            >
              <div>
                <label className="flex justify-between text-luxury-silver text-sm mb-2">
                  <span>Vehicle Price</span>
                  <span className="text-luxury-white font-semibold">${loanAmount.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="25000"
                  max="500000"
                  step="5000"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="w-full h-2 bg-luxury-gray rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                />
                <div className="flex justify-between text-xs text-luxury-silver mt-1">
                  <span>$25,000</span>
                  <span>$500,000</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between text-luxury-silver text-sm mb-2">
                  <span>Down Payment</span>
                  <span className="text-luxury-white font-semibold">${downPayment.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max={loanAmount * 0.5}
                  step="1000"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number(e.target.value))}
                  className="w-full h-2 bg-luxury-gray rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                />
                <div className="flex justify-between text-xs text-luxury-silver mt-1">
                  <span>$0</span>
                  <span>${(loanAmount * 0.5).toLocaleString()}</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between text-luxury-silver text-sm mb-2">
                  <span>Interest Rate</span>
                  <span className="text-luxury-white font-semibold">{interestRate}%</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="15"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                  className="w-full h-2 bg-luxury-gray rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                />
                <div className="flex justify-between text-xs text-luxury-silver mt-1">
                  <span>0%</span>
                  <span>15%</span>
                </div>
              </div>

              <div>
                <label className="flex justify-between text-luxury-silver text-sm mb-2">
                  <span>Loan Term</span>
                  <span className="text-luxury-white font-semibold">{loanTerm} months</span>
                </label>
                <input
                  type="range"
                  min="24"
                  max="84"
                  step="12"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="w-full h-2 bg-luxury-gray rounded-lg appearance-none cursor-pointer accent-luxury-gold"
                />
                <div className="flex justify-between text-xs text-luxury-silver mt-1">
                  <span>24 mo</span>
                  <span>84 mo</span>
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-xl font-display font-semibold text-luxury-white mb-8">
                Payment Summary
              </h3>

              <div className="text-center mb-8">
                <p className="text-luxury-silver text-sm mb-2">Estimated Monthly Payment</p>
                <p className="text-5xl font-display font-bold text-luxury-gold">
                  ${monthlyPayment.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-white/10">
                  <span className="text-luxury-silver">Vehicle Price</span>
                  <span className="text-luxury-white font-semibold">${loanAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-white/10">
                  <span className="text-luxury-silver">Down Payment</span>
                  <span className="text-luxury-white font-semibold">${downPayment.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-white/10">
                  <span className="text-luxury-silver">Amount Financed</span>
                  <span className="text-luxury-white font-semibold">${principal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-white/10">
                  <span className="text-luxury-silver">Total Interest</span>
                  <span className="text-luxury-white font-semibold">${totalInterest.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
                </div>
                <div className="flex justify-between py-3">
                  <span className="text-luxury-silver">Total Cost</span>
                  <span className="text-luxury-gold font-semibold">${(loanAmount + totalInterest).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</span>
                </div>
              </div>

              <a
                href="/contact"
                className="w-full mt-8 btn-primary flex items-center justify-center gap-2"
              >
                Apply for Financing
                <ArrowRight className="w-5 h-5" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Why Choose Us
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">Financing Benefits</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-8 rounded-2xl text-center"
              >
                <div className="w-16 h-16 mx-auto mb-6 bg-luxury-gold/10 rounded-full flex items-center justify-center">
                  <benefit.icon className="w-8 h-8 text-luxury-gold" />
                </div>
                <h3 className="text-xl font-display font-semibold text-luxury-white mb-3">
                  {benefit.title}
                </h3>
                <p className="text-luxury-silver text-sm">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              How It Works
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">Simple 4-Step Process</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className="glass p-8 rounded-2xl h-full">
                  <span className="text-4xl font-display font-bold text-luxury-gold/30">
                    {step.number}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-luxury-white mt-4 mb-3">
                    {step.title}
                  </h3>
                  <p className="text-luxury-silver text-sm">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-px bg-luxury-gold/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lenders */}
      <section className="py-20 bg-luxury-black">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-luxury-gold text-sm font-semibold tracking-wider uppercase">
              Our Partners
            </span>
            <h2 className="heading-lg text-luxury-white mt-4">Trusted Lenders</h2>
            <p className="text-luxury-silver mt-2">We work with top financial institutions to get you the best rates</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {lenders.map((lender, index) => (
              <motion.div
                key={lender}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass p-6 rounded-xl flex items-center justify-center"
              >
                <span className="text-luxury-silver font-semibold text-center">{lender}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-luxury-dark">
        <div className="section-padding max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 rounded-2xl text-center"
          >
            <h2 className="heading-md text-luxury-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-luxury-silver mb-8 max-w-2xl mx-auto">
              Apply now and get pre-approved for financing. Our team will work with you to find the best option for your budget.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="btn-primary inline-flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Apply Now
              </a>
              <a href="/inventory" className="btn-secondary inline-flex items-center justify-center">
                Browse Cars
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Financing;
