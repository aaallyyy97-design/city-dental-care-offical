
import React from 'react';
import { 
  Stethoscope, 
  Sparkles, 
  Smile, 
  ShieldCheck, 
  Baby, 
  Activity, 
  Clock, 
  Award, 
  Zap, 
  Shield 
} from 'lucide-react';
import { Service, Doctor, PricingPlan, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'general',
    title: 'General Dentistry',
    description: 'Comprehensive oral health maintenance, checkups, and hygiene treatments for the whole family.',
    icon: 'Stethoscope',
    benefits: ['Preventive care', 'Professional cleaning', 'Early detection']
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with advanced whitening, veneers, and smile design procedures.',
    icon: 'Sparkles',
    benefits: ['Enhanced aesthetics', 'Boosted confidence', 'Painless procedures']
  },
  {
    id: 'ortho',
    title: 'Orthodontics',
    description: 'Modern teeth straightening solutions including ceramic braces and clear aligners.',
    icon: 'Smile',
    benefits: ['Perfect alignment', 'Improved bite', 'Discreet options']
  },
  {
    id: 'implants',
    title: 'Dental Implants',
    description: 'Permanent tooth replacement solutions for single teeth or full mouth rehabilitation.',
    icon: 'ShieldCheck',
    benefits: ['Lifetime solution', 'Natural appearance', 'Restored function']
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    description: 'Specialized, child-friendly dental care in a warm and welcoming environment.',
    icon: 'Baby',
    benefits: ['Comforting atmosphere', 'Gentle treatments', 'Future oral health']
  },
  {
    id: 'emergency',
    title: 'Emergency Care',
    description: 'Rapid response for dental trauma, acute pain, or sudden oral health issues.',
    icon: 'Activity',
    benefits: ['24/7 Availability', 'Immediate relief', 'Priority scheduling']
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-sarah',
    name: 'Dr. Sarah Mitchell',
    role: 'Principal Dentist',
    specialty: 'Cosmetic Dentistry & Smile Design',
    qualifications: 'BDS, MDS (London)',
    bio: 'With over 15 years of experience, Dr. Mitchell is a leader in restorative dentistry.',
    image: 'https://picsum.photos/seed/dr1/400/400'
  },
  {
    id: 'dr-james',
    name: 'Dr. James Wilson',
    role: 'Orthodontist',
    specialty: 'Orthodontics & Clear Aligners',
    qualifications: 'DDS, MS Orthodontics',
    bio: 'Dr. Wilson specializes in creating perfect smiles using the latest aligner technology.',
    image: 'https://picsum.photos/seed/dr2/400/400'
  }
];

export const PRICING: PricingPlan[] = [
  { service: 'General Checkup', price: '$80', description: 'Comprehensive exam + X-rays' },
  { service: 'Teeth Whitening', price: '$299', description: 'In-office professional whitening' },
  { service: 'Dental Cleaning', price: '$120', description: 'Deep cleaning and polishing' },
  { service: 'Root Canal', price: 'From $450', description: 'Advanced pain-free treatment' }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    author: 'Emily Roberts',
    content: 'The most gentle and professional dental experience I have ever had. The team is amazing!',
    rating: 5,
    date: '2 months ago'
  },
  {
    id: '2',
    author: 'Michael Chen',
    content: 'CIT Dental Care transformed my smile. Their attention to detail is world-class.',
    rating: 5,
    date: '1 month ago'
  }
];

export const TRUST_SIGNALS = [
  { icon: <Award className="w-6 h-6 text-teal-600" />, title: 'Certified Experts', desc: 'Internationally trained doctors' },
  { icon: <Zap className="w-6 h-6 text-teal-600" />, title: 'Advanced Tech', desc: 'Latest diagnostic equipment' },
  { icon: <Shield className="w-6 h-6 text-teal-600" />, title: 'Safe & Hygienic', desc: 'Strict sterilization protocols' },
  { icon: <Clock className="w-6 h-6 text-teal-600" />, title: 'Timely Care', desc: 'Minimal waiting periods' }
];
