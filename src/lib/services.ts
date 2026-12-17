import type { ImageMetadata } from 'astro';
import brakes from '../assets/photos/brake-rotor.jpg';
import engine from '../assets/photos/engine-cylinder-heads-rebuild.jpg';
import engineBay from '../assets/photos/engine-bay-repair.jpg';
import transmission from '../assets/photos/transmission-install.jpg';
import electrical from '../assets/photos/electrical-wiring-diagnostics.jpg';
import alignment from '../assets/photos/wheel-alignment-readout.jpg';
import ac from '../assets/photos/ac-recharge-machine.jpg';

export interface Service {
  id: string;
  title: string;
  icon: string;
  short: string;
  body: string;
  items: string[];
  image?: { src: ImageMetadata; alt: string };
}

export const services: Service[] = [
  {
    id: 'brakes',
    title: 'Brakes',
    icon: 'brake',
    short: 'Pads, rotors, calipers and lines, with only the work you actually need.',
    body: 'Squealing, grinding or a soft pedal? We inspect the whole system and tell you straight what needs doing now and what can wait.',
    items: ['Brake pads & rotors', 'Calipers & hardware', 'Brake lines & fluid flush', 'ABS diagnostics'],
    image: { src: brakes, alt: 'New brake rotor installed on a vehicle hub' },
  },
  {
    id: 'diagnostics',
    title: 'Check Engine & Diagnostics',
    icon: 'gauge',
    short: 'Professional scan tools to find the real cause, not just clear the code.',
    body: 'A warning light is the start of the story. We trace it to the root cause and explain what we found before any work begins.',
    items: ['Check engine light', 'Drivability & stalling', 'Evap & emissions leaks', 'Pre-purchase inspections'],
    image: { src: engineBay, alt: 'Engine bay opened up for diagnosis at Clifford’s' },
  },
  {
    id: 'engine',
    title: 'Engine Repair',
    icon: 'engine',
    short: 'From timing belts to cylinder heads, the big jobs are done in-house.',
    body: 'We handle everything from routine belts and gaskets to major engine work, on domestic and foreign vehicles alike.',
    items: ['Timing belts & chains', 'Head gaskets & cylinder heads', 'Water pumps & cooling', 'Oil leaks'],
    image: { src: engine, alt: 'Cylinder heads removed during an engine repair' },
  },
  {
    id: 'transmission',
    title: 'Transmission & Drivetrain',
    icon: 'gear',
    short: 'Fluid services, repairs and complete transmission replacements.',
    body: 'Slipping, hard shifts or a leak? We service, repair and replace transmissions and keep the rest of the drivetrain healthy.',
    items: ['Transmission fluid service', 'Transmission replacement', 'Clutches', 'Axles, CV joints & differentials'],
    image: { src: transmission, alt: 'Transmission being installed from underneath a vehicle' },
  },
  {
    id: 'electrical',
    title: 'Electrical',
    icon: 'bolt',
    short: 'Batteries, alternators, starters and tricky wiring problems.',
    body: 'Electrical gremlins are our specialty: we track down shorts, failed modules and charging problems methodically.',
    items: ['Batteries & charging systems', 'Alternators & starters', 'Wiring harness repair', 'Lighting & accessories'],
    image: { src: electrical, alt: 'Wiring harness connectors being tested' },
  },
  {
    id: 'alignment',
    title: 'Alignment, Steering & Suspension',
    icon: 'wheel',
    short: 'Computerized wheel alignments plus shocks, struts and steering parts.',
    body: 'Pulling, a crooked wheel or uneven tire wear? Our computerized alignment system gets you tracking straight again.',
    items: ['Computerized wheel alignment', 'Shocks & struts', 'Tie rods & ball joints', 'Tire repair'],
    image: { src: alignment, alt: 'Computerized wheel alignment readout in the shop' },
  },
  {
    id: 'ac',
    title: 'Heating & A/C',
    icon: 'snow',
    short: 'A/C recharges, leak checks and heater repairs for Wisconsin weather.',
    body: 'Stay cool in July and warm in January. We diagnose and repair A/C and heating systems with professional equipment.',
    items: ['A/C recharge & leak test', 'Compressors & condensers', 'Heater cores & blend doors', 'Blower motors'],
    image: { src: ac, alt: 'Professional A/C recharge machine' },
  },
  {
    id: 'maintenance',
    title: 'Oil Changes & Maintenance',
    icon: 'oil',
    short: 'Oil changes, fluids, filters and factory-scheduled maintenance.',
    body: 'Regular maintenance is the cheapest repair there is. We follow your manufacturer’s schedule and keep good records.',
    items: ['Oil & filter changes', 'Fluid flushes', 'Filters, belts & hoses', 'Tune-ups & spark plugs'],
  },
];
