export interface ColorOption {
  id: string;
  name: string;
  series: 'Rebel Series' | 'Dapper Series' | 'Factory Series';
  hex: string;
  accentHex: string;
  image: string;
  description: string;
}

export interface SpecMetric {
  id: string;
  label: string;
  value: string;
  numericVal: number;
  unit: string;
  description: string;
}

export interface HunterFeature {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  highlight: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export interface TestRideBooking {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  preferredDate: string;
  colorPreference: string;
  timeSlot: string;
}
