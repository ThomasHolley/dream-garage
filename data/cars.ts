import { Car } from '@/types/car'
export const cars: Car[] = [
// Porsche
{
id: 'porsche-911-gt3-rs',
brand: 'Porsche',
model: '911 GT3 RS',
year: 2023,
horsepower: 525,
price: 230000,
image: '/cars/porsche-gt3rs.jpg',
category: ['Track', 'German'],
description: 'One of the most iconic track-focused Porsche ever built.'
},
{
id: 'porsche-carrera-gt',
brand: 'Porsche',
model: 'Carrera GT',
year: 2005,
horsepower: 612,
price: 1200000,
image: '/cars/carrera-gt.jpg',
category: ['Hypercar', 'Classic'],
description: 'Legendary V10 analog hypercar.'
},
// Ferrari
{
id: 'ferrari-laferrari',
brand: 'Ferrari',
model: 'LaFerrari',
year: 2015,
horsepower: 950,
price: 3500000,
image: '/cars/laferrari.jpg',
category: ['Hypercar'],
description: 'Hybrid hypercar masterpiece.'
},
{
id: 'ferrari-f40',
brand: 'Ferrari',
model: 'F40',
year: 1992,
horsepower: 478,
price: 2500000,
image: '/cars/f40.jpg',
category: ['Classic', 'Icon'],
description: 'One of the most iconic Ferraris ever made.'
},
// Lamborghini
{
id: 'lamborghini-aventador-svj',
brand: 'Lamborghini',
model: 'Aventador SVJ',
year: 2021,
horsepower: 770,
price: 600000,
image: '/cars/svj.jpg',
category: ['Hypercar'],
description: 'Extreme V12 Lamborghini.'
},
{
id: 'lamborghini-huracan-sto',
brand: 'Lamborghini',
model: 'Huracán STO',
year: 2022,
horsepower: 640,
price: 320000,
image: '/cars/huracan-sto.jpg',
category: ['Track'],
description: 'Track-focused supercar.'
},
// Aston Martin
{
id: 'aston-valkyrie',
brand: 'Aston Martin',
model: 'Valkyrie',
year: 2023,
horsepower: 1160,
price: 3000000,
image: '/cars/valkyrie.jpg',
category: ['Hypercar'],
description: 'F1-inspired hypercar.'
},
{
id: 'aston-dbs-superleggera',
brand: 'Aston Martin',
model: 'DBS Superleggera',
year: 2021,
horsepower: 725,
price: 280000,
image: '/cars/dbs.jpg',
category: ['GT'],
description: 'Luxury grand tourer.'
},
// Bugatti
{
id: 'bugatti-chiron-super-sport',
brand: 'Bugatti',
model: 'Chiron Super Sport',
year: 2022,
horsepower: 1600,
price: 3500000,
image: '/cars/chiron.jpg',
category: ['Hypercar'],
description: 'Top speed monster.'
},
{
id: 'bugatti-veyron',
brand: 'Bugatti',
model: 'Veyron',
year: 2010,
horsepower: 1001,
price: 1500000,
image: '/cars/veyron.jpg',
category: ['Hypercar', 'Legend'],
description: 'First modern hypercar icon.'
},
// Mazda
{
id: 'mazda-rx7',
brand: 'Mazda',
model: 'RX-7 FD',
year: 1999,
horsepower: 280,
price: 85000,
image: '/cars/rx7.jpg',
category: ['JDM'],
description: 'Rotary engine legend.'
},
{
id: 'mazda-mx5',
brand: 'Mazda',
model: 'MX-5 Miata',
year: 2020,
horsepower: 184,
price: 35000,
image: '/cars/mx5.jpg',
category: ['Roadster'],
description: 'Lightweight fun roadster.'
},
// Toyota
{
id: 'toyota-supra-mk4',
brand: 'Toyota',
model: 'Supra MK4',
year: 1998,
horsepower: 320,
price: 120000,
image: '/cars/supra.jpg',
category: ['JDM'],
description: 'Fast and Furious icon.'
},
{
id: 'toyota-gr-yaris',
brand: 'Toyota',
model: 'GR Yaris',
year: 2023,
horsepower: 261,
price: 45000,
image: '/cars/gr-yaris.jpg',
category: ['Rally'],
description: 'Pocket rocket rally car.'
},
// Volkswagen
{
id: 'vw-golf-r',
brand: 'Volkswagen',
model: 'Golf R',
year: 2023,
horsepower: 320,
price: 55000,
image: '/cars/golf-r.jpg',
category: ['Hot Hatch'],
description: 'Daily performance hatch.'
},
{
id: 'vw-golf-gti-mk1',
brand: 'Volkswagen',
model: 'Golf GTI MK1',
year: 1983,
horsepower: 112,
price: 30000,
image: '/cars/gti-mk1.jpg',
category: ['Classic'],
description: 'Original hot hatch legend.'
},
// Audi
{
id: 'audi-r8',
brand: 'Audi',
model: 'R8 V10',
year: 2022,
horsepower: 620,
price: 180000,
image: '/cars/r8.jpg',
category: ['Supercar'],
description: 'Everyday supercar.'
},
{
id: 'audi-rs6-avant',
brand: 'Audi',
model: 'RS6 Avant',
year: 2023,
horsepower: 600,
price: 140000,
image: '/cars/rs6.jpg',
category: ['Wagon', 'Performance'],
description: 'Family missile.'
},
// BMW
{
id: 'bmw-m3-e46',
brand: 'BMW',
model: 'M3 E46',
year: 2005,
horsepower: 343,
price: 60000,
image: '/cars/m3-e46.jpg',
category: ['Classic'],
description: 'Driver’s car legend.'
},
{
id: 'bmw-m5-cs',
brand: 'BMW',
model: 'M5 CS',
year: 2022,
horsepower: 635,
price: 160000,
image: '/cars/m5-cs.jpg',
category: ['Sedan'],
description: 'Ultimate performance sedan.'
},
// Chevrolet
{
id: 'corvette-c8',
brand: 'Chevrolet',
model: 'Corvette C8',
year: 2023,
horsepower: 495,
price: 90000,
image: '/cars/corvette-c8.jpg',
category: ['Sports'],
description: 'Mid-engine American sports car.'
},
{
id: 'camaro-zl1',
brand: 'Chevrolet',
model: 'Camaro ZL1',
year: 2021,
horsepower: 650,
price: 75000,
image: '/cars/camaro-zl1.jpg',
category: ['Muscle'],
description: 'Raw American muscle.'
},
// Ford
{
id: 'ford-gt',
brand: 'Ford',
model: 'GT',
year: 2019,
horsepower: 647,
price: 500000,
image: '/cars/ford-gt.jpg',
category: ['Hypercar'],
description: 'Le Mans inspired supercar.'
},
{
id: 'mustang-gt500',
brand: 'Ford',
model: 'Mustang Shelby GT500',
year: 2022,
horsepower: 760,
price: 90000,
image: '/cars/gt500.jpg',
category: ['Muscle'],
description: 'Ultimate Mustang.'
},
// Mercedes
{
id: 'mercedes-amg-one',
brand: 'Mercedes-Benz',
model: 'AMG One',
year: 2023,
horsepower: 1063,
price: 2700000,
image: '/cars/amg-one.jpg',
category: ['Hypercar'],
description: 'F1 engine road car.'
},
{
id: 'amg-gt-black-series',
brand: 'Mercedes-Benz',
model: 'AMG GT Black Series',
year: 2021,
horsepower: 730,
price: 350000,
image: '/cars/gt-black.jpg',
category: ['Track'],
description: 'Track beast.'
},
{
id: 'renault-twingo-first-edition',
brand: 'Renault',
model: 'Twingo First Edition',
year: 1999,
horsepower: 50,
price: 1000,
image: '/cars/twingo.jpg',
category: ['City'],
description: 'Little Frog.'
}
]