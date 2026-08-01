import { ColorOption, SpecMetric, HunterFeature, GalleryItem } from '../types';

export const hunterColorways: ColorOption[] = [
  {
    id: 'rebel-red',
    name: 'Rebel Red',
    series: 'Rebel Series',
    hex: '#D32027',
    accentHex: '#111111',
    image: '/src/assets/images/hunter_rebel_red_1785591494930.jpg',
    description: 'Dynamic dual-tone crimson red with bold Royal Enfield wing branding. Designed for high-contrast street presence.'
  },
  {
    id: 'dapper-ash',
    name: 'Dapper Ash',
    series: 'Dapper Series',
    hex: '#8A959E',
    accentHex: '#222222',
    image: '/src/assets/images/hunter_dapper_ash_1785591510478.jpg',
    description: 'Sleek brushed ash silver finish with dark graphite accents and minimalist Royal Enfield insignia.'
  },
  {
    id: 'tokyo-black',
    name: 'Tokyo Black',
    series: 'Factory Series',
    hex: '#141414',
    accentHex: '#D32027',
    image: '/src/assets/images/hunter_tokyo_black_1785591530271.jpg',
    description: 'Stealth midnight black bodywork highlighted by subtle Royal Enfield red pinstripes and blacked-out mechanicals.'
  }
];

export const hunterSpecs: SpecMetric[] = [
  {
    id: 'engine',
    label: 'Engine',
    value: '349 cc',
    numericVal: 349,
    unit: 'cc',
    description: 'J-Series Air-Oil Cooled Single Cylinder DOHC'
  },
  {
    id: 'power',
    label: 'Max Power',
    value: '20.2 BHP',
    numericVal: 20.2,
    unit: 'BHP @ 6,100 RPM',
    description: 'Linear throttle response tuned for punchy urban acceleration'
  },
  {
    id: 'torque',
    label: 'Max Torque',
    value: '27 Nm',
    numericVal: 27,
    unit: 'Nm @ 4,000 RPM',
    description: 'Low-end torque for quick overtake power without gear hunting'
  },
  {
    id: 'mileage',
    label: 'Fuel Mileage',
    value: '36.2 km/l',
    numericVal: 36.2,
    unit: 'km/l',
    description: 'Optimized fuel economy with 13 Litres tank range'
  },
  {
    id: 'weight',
    label: 'Kerb Weight',
    value: '181 kg',
    numericVal: 181,
    unit: 'kg',
    description: 'Ultra-agile chassis tuned for effortless city lane carving'
  },
  {
    id: 'fuel',
    label: 'Fuel Tank',
    value: '13.0 L',
    numericVal: 13,
    unit: 'Liters',
    description: 'Ergonomic teardrop tank with retro knee recesses'
  }
];

export const hunterFeatures: HunterFeature[] = [
  {
    id: 'chassis',
    title: 'Agile Street Geometry',
    subtitle: '17-inch Tubeless Cast Alloy Wheels',
    description: 'Short wheelbase, steep rake angle, and low center of gravity combine to deliver razor-sharp maneuverability through dense city traffic.',
    iconName: 'Compass',
    highlight: 'Short 1,370mm Wheelbase'
  },
  {
    id: 'engine-tech',
    title: 'J-Series Engine Platform',
    subtitle: '349cc Counterbalanced Powerplant',
    description: 'Engineered with a primary balancer shaft to virtually eliminate high-frequency engine vibration while preserving the iconic Royal Enfield thump.',
    iconName: 'Zap',
    highlight: 'Characteristic Exhaust Beat'
  },
  {
    id: 'ergonomics',
    title: 'Accessible Ergonomics',
    subtitle: '790mm Low Seat Height & Wide Handlebars',
    description: 'Designed for total rider confidence. Low seat height allows flat-foot ground touch, paired with wide upright bars for commanding visibility.',
    iconName: 'Shield',
    highlight: '790mm Low Rider Seat'
  }
];

export const hunterGallery: GalleryItem[] = [
  {
    id: 'hero-shot',
    title: 'Street Command',
    category: 'Design',
    image: '/src/assets/images/hunter_rebel_red_1785591494930.jpg',
    caption: 'Rebel Red dual-tone tank parked under atmospheric fog on scenic mountain road.'
  },
  {
    id: 'cockpit',
    title: 'Retro-Modern Cockpit',
    category: 'Cockpit',
    image: '/src/assets/images/hunter_cockpit_detail_1785591545488.jpg',
    caption: 'Digi-analog speedometer with LCD trip info and optional Tripper turn-by-turn navigation.'
  },
  {
    id: 'action',
    title: 'Pure Riding Freedom',
    category: 'Performance',
    image: '/src/assets/images/hunter_mountain_action_1785591559950.jpg',
    caption: 'Dynamic cornering geometry leaning into mountain curves at golden hour sunset.'
  },
  {
    id: 'dapper-silver',
    title: 'Urban Sophistication',
    category: 'Colorways',
    image: '/src/assets/images/hunter_dapper_ash_1785591510478.jpg',
    caption: 'Dapper Ash brushed silver finish reflecting twilight street lights.'
  },
  {
    id: 'tokyo-stealth',
    title: 'Night Cruiser',
    category: 'Colorways',
    image: '/src/assets/images/hunter_tokyo_black_1785591530271.jpg',
    caption: 'Tokyo Black stealth styling with blacked-out alloy wheels and exhaust headers.'
  }
];
