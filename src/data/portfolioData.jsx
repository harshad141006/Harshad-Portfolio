import {
  FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaNodeJs, FaDatabase,
  FaAws, FaGithub, FaLinkedin, FaJava, FaPhone, FaEnvelope
} from 'react-icons/fa';
import {
  SiTailwindcss, SiExpress, SiMongodb, SiVercel, SiCplusplus,
  SiLeetcode, SiPython, SiArduino
} from 'react-icons/si';
import { TbBrandCpp, TbApi } from 'react-icons/tb';

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export const skills = {
  Frontend: [
    { name: 'HTML', icon: FaHtml5, level: 90, color: '#E34F26' },
    { name: 'CSS', icon: FaCss3Alt, level: 85, color: '#1572B6' },
    { name: 'JavaScript', icon: FaJsSquare, level: 80, color: '#F7DF1E' },
    { name: 'ReactJS', icon: FaReact, level: 82, color: '#61DAFB' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, level: 85, color: '#06B6D4' },
  ],
  Backend: [
    { name: 'Node.js', icon: FaNodeJs, level: 78, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, level: 75, color: '#FFFFFF' },
    { name: 'REST APIs', icon: TbApi, level: 77, color: '#A8A8A8' },
  ],
  Database: [
    { name: 'MongoDB', icon: SiMongodb, level: 75, color: '#47A248' },
    { name: 'SQL', icon: FaDatabase, level: 72, color: '#4479A1' },
  ],
  Cloud: [
    { name: 'AWS EC2', icon: FaAws, level: 68, color: '#FF9900' },
    { name: 'AWS S3', icon: FaAws, level: 65, color: '#FF9900' },
    { name: 'Vercel', icon: SiVercel, level: 80, color: '#FFFFFF' },
  ],
  Languages: [
    { name: 'C', icon: TbBrandCpp, level: 82, color: '#A8B9CC' },
    { name: 'C++', icon: SiCplusplus, level: 80, color: '#00599C' },
    { name: 'Java', icon: FaJava, level: 75, color: '#ED8B00' },
  ],
  'Core Concepts': [
    { name: 'DSA', icon: FaDatabase, level: 78, color: '#A8A8A8' },
    { name: 'OOP', icon: FaJava, level: 80, color: '#C0C0C0' },
    { name: 'DBMS', icon: FaDatabase, level: 75, color: '#808080' },
  ],
};

export const projects = [
  {
    title: 'AI Crop Disease Detection',
    description:
      'AI-powered system that detects crop diseases from plant images and provides treatment recommendations.',
    tech: ['Python', 'Machine Learning', 'Image Processing'],
    icon: '🌾',
    gradient: 'from-green-900/30 to-emerald-900/20',
  },
  {
    title: 'Lunex – Smart Hostel Laundry Management',
    description:
      'Laundry management platform with machine booking, RFID authentication, real-time tracking, notifications, admin controls, and issue reporting.',
    tech: ['ReactJS', 'Node.js', 'Express.js', 'MongoDB', 'ESP32', 'RFID'],
    icon: '🧺',
    gradient: 'from-blue-900/30 to-indigo-900/20',
  },
];

export const achievements = [
  {
    title: '2nd Place – Freshathon 3.0',
    description: 'Hackathon',
    icon: '🏆',
    count: 2,
    suffix: 'nd',
    label: 'Place',
  },
  {
    title: '130+ LeetCode Problems',
    description: 'Problems Solved',
    icon: '💻',
    count: 130,
    suffix: '+',
    label: 'Solved',
  },
  {
    title: '1100+ SkillRack Problems',
    description: 'Problems Solved',
    icon: '🎯',
    count: 1100,
    suffix: '+',
    label: 'Solved',
  },
  {
    title: '340+ Bronze Badges',
    description: 'SkillRack Badges',
    icon: '🥉',
    count: 340,
    suffix: '+',
    label: 'Badges',
  },
];

export const certifications = [
  { title: 'Oracle Java Badge', issuer: 'Oracle', icon: '☕' },
  { title: 'DSA using C & C++', issuer: 'Udemy', icon: '📊' },
  { title: 'C Programming', issuer: 'IIT Bombay', icon: '💻' },
  { title: 'C++ Programming', issuer: 'IIT Bombay', icon: '⚙️' },
  { title: 'Introduction to SQL', issuer: 'SoloLearn', icon: '🗄️' },
];

export const codingProfiles = [
  {
    name: 'GitHub',
    icon: FaGithub,
    url: 'https://github.com/harshad',
    color: '#FFFFFF',
    description: 'Open source contributions & projects',
  },
  {
    name: 'LeetCode',
    icon: SiLeetcode,
    url: 'https://leetcode.com/harshad',
    color: '#FFA116',
    description: '130+ problems solved',
  },
  {
    name: 'SkillRack',
    icon: FaDatabase,
    url: 'https://skillrack.com',
    color: '#00B4D8',
    description: '1100+ problems solved',
  },
];

export const experience = {
  company: 'BetterTomorrow',
  role: 'Full Stack Developer Intern',
  period: '2025',
  description: 'Developed production-ready MERN Stack applications with focus on scalability and user experience.',
  responsibilities: [
    'Developed MERN Stack applications',
    'Built REST APIs',
    'Implemented Authentication',
    'MongoDB Integration',
    'AWS Deployment',
    'Vercel Hosting',
  ],
  tech: ['React', 'Node.js', 'Express', 'MongoDB', 'AWS', 'Vercel'],
};

export const education = {
  degree: 'B.E Computer Science and Engineering',
  institution: 'Sri Eshwar College of Engineering',
  period: '2024 – 2028',
  cgpa: '7.1',
};

export const contactInfo = {
  phone: '9344149075',
  email: 'harshad.r2024cse@sece.ac.in',
  github: 'https://github.com/harshad',
  linkedin: 'https://linkedin.com/in/harshad',
};
