export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  mileage: number;
  fuelType: string;
  transmission: string;
  engine: string;
  horsepower: number;
  color: string;
  condition: 'New' | 'Used' | 'Certified Pre-Owned';
  images: string[];
  features: string[];
  description: string;
}

export const cars: Car[] = [
  {
    id: '1',
    brand: 'Mercedes-Benz',
    model: 'S-Class S580',
    year: 2024,
    price: 125000,
    mileage: 0,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    engine: '4.0L V8 Biturbo',
    horsepower: 496,
    color: 'Black Obsidian',
    condition: 'New',
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800',
      'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800',
    ],
    features: ['MBUX Hyperscreen', 'Burmester 4D Audio', 'Active Body Control', 'Night Vision', 'Massage Seats'],
    description: 'The epitome of luxury and innovation. The S-Class sets the standard for premium sedans.'
  },
  {
    id: '2',
    brand: 'BMW',
    model: 'X7 M60i',
    year: 2024,
    price: 108000,
    mileage: 1500,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    engine: '4.4L V8 TwinPower',
    horsepower: 523,
    color: 'Alpine White',
    condition: 'Certified Pre-Owned',
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800',
      'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800',
    ],
    features: ['Executive Lounge Seating', 'Sky Lounge LED Roof', 'Bowers & Wilkins Audio', 'Air Suspension', 'Gesture Control'],
    description: 'Ultimate luxury SUV with commanding presence and exceptional performance.'
  },
  {
    id: '3',
    brand: 'Porsche',
    model: '911 Carrera S',
    year: 2023,
    price: 135000,
    mileage: 3200,
    fuelType: 'Gasoline',
    transmission: 'PDK Automatic',
    engine: '3.0L Twin-Turbo Flat-6',
    horsepower: 443,
    color: 'Racing Yellow',
    condition: 'Used',
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800',
    ],
    features: ['Sport Chrono Package', 'PASM Active Suspension', 'Sport Exhaust', 'BOSE Audio', 'Panoramic Roof'],
    description: 'The iconic 911. Pure driving pleasure meets everyday usability.'
  },
  {
    id: '4',
    brand: 'Audi',
    model: 'RS e-tron GT',
    year: 2024,
    price: 142000,
    mileage: 0,
    fuelType: 'Electric',
    transmission: 'Automatic',
    engine: 'Dual Electric Motors',
    horsepower: 637,
    color: 'Tactical Green',
    condition: 'New',
    images: [
      'https://images.unsplash.com/photo-1614200187524-dc4110a6f6c2?w=800',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800',
    ],
    features: ['Quattro AWD', 'Matrix LED Headlights', 'Bang & Olufsen Audio', 'Adaptive Air Suspension', 'Virtual Cockpit'],
    description: 'Electric performance at its finest. Instant acceleration with zero emissions.'
  },
  {
    id: '5',
    brand: 'Range Rover',
    model: 'Autobiography',
    year: 2024,
    price: 165000,
    mileage: 500,
    fuelType: 'Hybrid',
    transmission: 'Automatic',
    engine: '3.0L Inline-6 Mild Hybrid',
    horsepower: 395,
    color: 'Santorini Black',
    condition: 'New',
    images: [
      'https://images.unsplash.com/photo-1563720360172-67b8f3dce741?w=800',
      'https://images.unsplash.com/photo-1606220838315-056192d5e927?w=800',
    ],
    features: ['Executive Class Rear Seats', 'Meridian Signature Audio', 'All-Terrain Progress Control', 'Pixel LED Headlights', 'Deployable Tow Hitch'],
    description: 'The pinnacle of luxury SUVs. Unmatched capability meets refined elegance.'
  },
  {
    id: '6',
    brand: 'Lamborghini',
    model: 'Huracan EVO',
    year: 2023,
    price: 245000,
    mileage: 2800,
    fuelType: 'Gasoline',
    transmission: 'Automatic',
    engine: '5.2L V10 Naturally Aspirated',
    horsepower: 631,
    color: 'Arancio Borealis',
    condition: 'Used',
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800',
    ],
    features: ['LDVI Dynamic System', 'Magneto-Rheological Suspension', 'Carbon Ceramic Brakes', 'Lamborghini Infotainment', 'Drive Mode Selector'],
    description: 'Raw emotion meets cutting-edge technology. The ultimate expression of automotive passion.'
  },
];

export const brands = ['All', 'Mercedes-Benz', 'BMW', 'Porsche', 'Audi', 'Range Rover', 'Lamborghini'];

export const priceRanges = [
  { label: 'All Prices', min: 0, max: Infinity },
  { label: 'Under $100,000', min: 0, max: 100000 },
  { label: '$100,000 - $150,000', min: 100000, max: 150000 },
  { label: '$150,000 - $200,000', min: 150000, max: 200000 },
  { label: 'Over $200,000', min: 200000, max: Infinity },
];

export const years = ['All Years', '2024', '2023', '2022', '2021'];

export const conditions = ['All Conditions', 'New', 'Used', 'Certified Pre-Owned'];

export const fuelTypes = ['All Fuel Types', 'Gasoline', 'Electric', 'Hybrid', 'Diesel'];
