import { Course } from './types';

export const COURSES: Course[] = [
  {
    id: '1',
    title: 'Advanced Cognitive Behavioral Therapy',
    description: 'Deep dive into specialized CBT techniques for complex trauma and anxiety disorders.',
    instructor: 'Dr. Sarah Garraway',
    price: 149.99,
    duration: '6 Hours',
    thumbnail: 'https://picsum.photos/seed/cbt/800/600',
    category: 'Clinical Skills'
  },
  {
    id: '2',
    title: 'Ethics in Digital Private Practice',
    description: 'Navigating the legal and ethical landscape of teletherapy and digital health records.',
    instructor: 'Mark Thompson, JD',
    price: 89.99,
    duration: '3 Hours',
    thumbnail: 'https://picsum.photos/seed/ethics/800/600',
    category: 'Ethics'
  },
  {
    id: '3',
    title: 'Mindfulness-Based Stress Reduction',
    description: 'Integrating MBSR into clinical sessions for chronic pain and stress management.',
    instructor: 'Elena Rodriguez, LCSW',
    price: 119.99,
    duration: '4.5 Hours',
    thumbnail: 'https://picsum.photos/seed/mindful/800/600',
    category: 'Wellness'
  },
  {
    id: '4',
    title: 'Child and Adolescent Play Therapy',
    description: 'Foundational techniques for working with children through therapeutic play.',
    instructor: 'Dr. Sarah Garraway',
    price: 199.99,
    duration: '8 Hours',
    thumbnail: 'https://picsum.photos/seed/play/800/600',
    category: 'Pediatrics'
  }
];
