import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Search, Filter, ChevronDown, Grid, List, ArrowRight, X } from 'lucide-react';
import { cars, brands, priceRanges, years, conditions, fuelTypes, type Car } from '../data/cars';

const Inventory = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
  const [selectedYear, setSelectedYear] = useState('All Years');
  const [selectedCondition, setSelectedCondition] = useState('All Conditions');
  const [selectedFuelType, setSelectedFuelType] = useState('All Fuel Types');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  const filteredCars = useMemo(() => {
    return cars.filter((car: Car) => {
      const matchesSearch = car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           car.model.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand = selectedBrand === 'All' || car.brand === selectedBrand;
      const matchesPrice = car.price >= selectedPriceRange.min && car.price <= selectedPriceRange.max;
      const matchesYear = selectedYear === 'All Years' || car.year.toString() === selectedYear;
      const matchesCondition = selectedCondition === 'All Conditions' || car.condition === selectedCondition;
      const matchesFuelType = selectedFuelType === 'All Fuel Types' || car.fuelType === selectedFuelType;

      return matchesSearch && matchesBrand && matchesPrice && matchesYear && matchesCondition && matchesFuelType;
    });
  }, [searchQuery, selectedBrand, selectedPriceRange, selectedYear, selectedCondition, selectedFuelType]);

  const sortedCars = useMemo(() => {
    const sorted = [...filteredCars];
    switch (sortBy) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'year-new':
        return sorted.sort((a, b) => b.year - a.year);
      case 'year-old':
        return sorted.sort((a, b) => a.year - b.year);
      default:
        return sorted;
    }
  }, [filteredCars, sortBy]);

  const clearFilters = () => {
    setSelectedBrand('All');
    setSelectedPriceRange(priceRanges[0]);
    setSelectedYear('All Years');
    setSelectedCondition('All Conditions');
    setSelectedFuelType('All Fuel Types');
    setSearchQuery('');
  };

  const hasActiveFilters = selectedBrand !== 'All' || 
                          selectedPriceRange.label !== 'All Prices' ||
                          selectedYear !== 'All Years' ||
                          selectedCondition !== 'All Conditions' ||
                          selectedFuelType !== 'All Fuel Types' ||
                          searchQuery !== '';

  return (
    <div className="pt-20 min-h-screen bg-luxury-black">
      {/* Header */}
      <div className="bg-luxury-dark border-b border-white/10">
        <div className="section-padding max-w-7xl mx-auto py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="heading-lg text-luxury-white mb-2">Our Inventory</h1>
            <p className="text-luxury-silver">Discover {cars.length} premium vehicles</p>
          </motion.div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="sticky top-20 z-40 bg-luxury-black/95 backdrop-blur-xl border-b border-white/10">
        <div className="section-padding max-w-7xl mx-auto py-4">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-silver" />
              <input
                type="text"
                placeholder="Search by brand or model..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white placeholder-luxury-silver focus:outline-none focus:border-luxury-gold"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X className="w-5 h-5 text-luxury-silver hover:text-luxury-white" />
                </button>
              )}
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center justify-center gap-2 px-6 py-3 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white"
            >
              <Filter className="w-5 h-5" />
              Filters
              {hasActiveFilters && (
                <span className="w-2 h-2 bg-luxury-gold rounded-full" />
              )}
            </button>

            {/* Sort & View */}
            <div className="flex gap-4">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-6 py-3 pr-10 bg-luxury-dark border border-white/10 rounded-xl text-luxury-white focus:outline-none focus:border-luxury-gold cursor-pointer"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="year-new">Year: Newest First</option>
                  <option value="year-old">Year: Oldest First</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-luxury-silver pointer-events-none" />
              </div>

              <div className="flex bg-luxury-dark border border-white/10 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-luxury-gold text-luxury-black' : 'text-luxury-silver'}`}
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-luxury-gold text-luxury-black' : 'text-luxury-silver'}`}
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Filters */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:flex flex-wrap gap-4 mt-4 pt-4 border-t border-white/10`}>
            {/* Brand Filter */}
            <div className="relative">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 bg-luxury-dark border border-white/10 rounded-lg text-luxury-white text-sm focus:outline-none focus:border-luxury-gold cursor-pointer"
              >
                {brands.map(brand => <option key={brand} value={brand}>{brand}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-silver pointer-events-none" />
            </div>

            {/* Price Filter */}
            <div className="relative">
              <select
                value={selectedPriceRange.label}
                onChange={(e) => setSelectedPriceRange(priceRanges.find(r => r.label === e.target.value) || priceRanges[0])}
                className="appearance-none px-4 py-2 pr-10 bg-luxury-dark border border-white/10 rounded-lg text-luxury-white text-sm focus:outline-none focus:border-luxury-gold cursor-pointer"
              >
                {priceRanges.map(range => <option key={range.label} value={range.label}>{range.label}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-silver pointer-events-none" />
            </div>

            {/* Year Filter */}
            <div className="relative">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 bg-luxury-dark border border-white/10 rounded-lg text-luxury-white text-sm focus:outline-none focus:border-luxury-gold cursor-pointer"
              >
                {years.map(year => <option key={year} value={year}>{year}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-silver pointer-events-none" />
            </div>

            {/* Condition Filter */}
            <div className="relative">
              <select
                value={selectedCondition}
                onChange={(e) => setSelectedCondition(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 bg-luxury-dark border border-white/10 rounded-lg text-luxury-white text-sm focus:outline-none focus:border-luxury-gold cursor-pointer"
              >
                {conditions.map(condition => <option key={condition} value={condition}>{condition}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-silver pointer-events-none" />
            </div>

            {/* Fuel Type Filter */}
            <div className="relative">
              <select
                value={selectedFuelType}
                onChange={(e) => setSelectedFuelType(e.target.value)}
                className="appearance-none px-4 py-2 pr-10 bg-luxury-dark border border-white/10 rounded-lg text-luxury-white text-sm focus:outline-none focus:border-luxury-gold cursor-pointer"
              >
                {fuelTypes.map(fuel => <option key={fuel} value={fuel}>{fuel}</option>)}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-luxury-silver pointer-events-none" />
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2 text-luxury-gold hover:text-luxury-gold-light text-sm transition-colors"
              >
                <X className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>

          {/* Results Count */}
          <div className="mt-4 text-luxury-silver text-sm">
            Showing {sortedCars.length} of {cars.length} vehicles
          </div>
        </div>
      </div>

      {/* Car Grid/List */}
      <div className="section-padding max-w-7xl mx-auto py-8">
        {sortedCars.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-luxury-silver text-xl mb-4">No vehicles found matching your criteria</p>
            <button
              onClick={clearFilters}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'flex flex-col gap-4'}>
            {sortedCars.map((car, index) => (
              <motion.div
                key={car.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={viewMode === 'list' ? 'card-luxury flex flex-col md:flex-row' : 'card-luxury'}
              >
                <div className={`relative overflow-hidden ${viewMode === 'list' ? 'md:w-72 aspect-[4/3]' : 'aspect-[16/10]'}`}>
                  <img
                    src={car.images[0]}
                    alt={`${car.brand} ${car.model}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                      car.condition === 'New' ? 'bg-luxury-gold text-luxury-black' :
                      car.condition === 'Certified Pre-Owned' ? 'bg-green-500 text-white' :
                      'bg-blue-500 text-white'
                    }`}>
                      {car.condition}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex-1">
                  <h3 className="text-xl font-display font-semibold text-luxury-white mb-2">
                    {car.brand} {car.model}
                  </h3>
                  <p className="text-luxury-silver text-sm mb-4">
                    {car.year} • {car.mileage.toLocaleString()} miles • {car.fuelType}
                  </p>
                  
                  {viewMode === 'list' && (
                    <p className="text-luxury-silver text-sm mb-4 line-clamp-2">
                      {car.description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mb-4">
                    {car.features.slice(0, viewMode === 'list' ? 4 : 2).map(feature => (
                      <span key={feature} className="px-2 py-1 bg-white/5 text-luxury-silver text-xs rounded">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-luxury-gold">
                      ${car.price.toLocaleString()}
                    </span>
                    <Link
                      to={`/car/${car.id}`}
                      className="flex items-center gap-1 text-luxury-white hover:text-luxury-gold transition-colors"
                    >
                      View Details
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Inventory;
