import {
  FaGithub,
  FaLinkedin,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaJs,
  FaDatabase
} from 'react-icons/fa';
import { SiSpringboot, SiMysql, SiThreedotjs, SiOpencv, SiDjango, SiMediapipe } from 'react-icons/si';

export const navItems = [
  ['Journey', 'journey'],
  ['Projects', 'projects'],
  ['Skills', 'skills'],
  ['Achievements', 'achievements'],
  ['Gallery', 'beyond'],
  ['Contact', 'contact']
];

export const journey = [
  {
    year: 'Chapter 01',
    title: 'CSE at Panimalar College',
    detail: 'Building a strong computer science foundation with a CGPA of 8.6 and a focus on turning theory into working systems.'
  },
  {
    year: 'Chapter 02',
    title: 'Core Engineering Stack',
    detail: 'Learning Java, React, Spring Boot and SQL through practical interfaces, backend logic and data-driven problem solving.'
  },
  {
    year: 'Chapter 03',
    title: 'Cognizant Full Stack Internship',
    detail: 'Sharpening production thinking across full stack workflows, clean implementation and collaborative delivery.'
  },
  {
    year: 'Chapter 04',
    title: 'Hackathons & Achievements',
    detail: 'Designing under pressure, presenting ideas clearly and building prototypes that solve visible real-world problems.'
  },
  {
    year: 'Chapter 05',
    title: 'Future: AI + Full Stack',
    detail: 'Aiming to blend intelligent systems with reliable full stack products that feel useful, human and scalable.'
  }
];

export const projects = [
  {
    id: 'traffic',
    title: 'Smart Traffic Management System',
    kicker: 'Smart city intelligence',
    description:
      'An adaptive traffic control concept using computer vision and reinforcement learning to reduce congestion and make intersections respond to real-time demand.',
    stack: ['YOLOv8', 'OpenCV', 'Reinforcement Learning', 'Python'],
    github: 'https://github.com/sowmiyasobanbabu',
    theme: 'cyan',
    metrics: ['Vehicle density', 'Signal priority', 'Wait-time reduction'],
    icon: SiOpencv
  },
  {
    id: 'sign',
    title: 'Assistive Sign Language Translator',
    kicker: 'Accessible healthcare flow',
    description:
      'A gesture recognition experience that translates sign language movement into understandable output, supporting clearer communication in care settings.',
    stack: ['MediaPipe', 'Django', 'Gesture AI', 'Healthcare UI'],
    github: 'https://github.com/sowmiyasobanbabu',
    theme: 'rose',
    metrics: ['Gesture capture', 'Pose mapping', 'Text translation'],
    icon: SiDjango
  }
];

export const skills = [
  ['Java', FaJava],
  ['React', FaReact],
  ['Spring Boot', SiSpringboot],
  ['MySQL', SiMysql],
  ['HTML', FaHtml5],
  ['CSS', FaCss3Alt],
  ['Git', FaGitAlt],
  ['JavaScript', FaJs],
  ['Three.js', SiThreedotjs],
  ['SQL', FaDatabase],
  ['MediaPipe', SiMediapipe]
];

export const achievements = [
  ['CTS Hackathon Award', 'Recognized for building a strong problem-solving prototype with real implementation value.'],
  ['Paper Presentation Prize', 'Presented technical ideas with clarity, evidence and practical impact.'],
  ['Certifications', 'Continued learning across full stack development, Java, frontend engineering and emerging AI tools.']
];

export const moments = [
  ['Hackathon Mode', 'Rapid ideas, late debugging, and demo-day energy.'],
  ['Team Sprint', 'Collaborating across design, logic and presentation.'],
  ['Tech Event', 'Learning from builders and bringing new patterns back into projects.'],
  ['Memory Wall', 'Small milestones that slowly become a developer story.']
];

export const socials = [
  ['GitHub', FaGithub, import.meta.env.VITE_GITHUB_URL || 'https://github.com/sowmiyasobanbabu'],
  ['LinkedIn', FaLinkedin, import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/sowmiya-sobanbabu-934487271/']
];
