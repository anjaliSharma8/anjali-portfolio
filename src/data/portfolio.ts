import {
  SiReact,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPython,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiGit,
  SiGithub,
  SiPostman,
  SiJupyter,
  SiC,
  SiCplusplus,
  SiJavascript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import type { IconType } from 'react-icons';

export type SkillGroup = {
  title: string;
  icon: IconType;
  color: string;
  skills: { name: string; icon?: IconType; color?: string }[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: 'Programming',
    icon: SiCplusplus,
    color: '#00599C',
    skills: [
      { name: 'C', icon: SiC, color: '#A8B9CC' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    ],
  },
  {
    title: 'Frontend',
    icon: SiReact,
    color: '#61DAFB',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: SiCss, color: '#1572B6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    ],
  },
  {
    title: 'Backend',
    icon: SiNodedotjs,
    color: '#83CD29',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#83CD29' },
      { name: 'Express.js', icon: SiExpress, color: '#FFFFFF' },
      { name: 'REST APIs', color: '#8B5CF6' },
    ],
  },
  {
    title: 'Database',
    icon: SiMongodb,
    color: '#47A248',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ],
  },
  {
    title: 'Machine Learning',
    icon: SiScikitlearn,
    color: '#F7931E',
    skills: [
      { name: 'Scikit-Learn', icon: SiScikitlearn, color: '#F7931E' },
      { name: 'Pandas', icon: SiPandas, color: '#150458' },
      { name: 'NumPy', icon: SiNumpy, color: '#013243' },
      { name: 'Matplotlib', color: '#06B6D4' },
      { name: 'EDA', color: '#8B5CF6' },
      { name: 'Feature Engineering', color: '#6366F1' },
      { name: 'Data Cleaning', color: '#06B6D4' },
      { name: 'Feature Scaling', color: '#8B5CF6' },
      { name: 'PCA', color: '#6366F1' },
      { name: 'K-Means', color: '#06B6D4' },
      { name: 'Agglomerative Clustering', color: '#8B5CF6' },
      { name: 'Silhouette Analysis', color: '#6366F1' },
    ],
  },
  {
    title: 'Tools',
    icon: SiGit,
    color: '#F05032',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#FFFFFF' },
      { name: 'VS Code', icon: VscVscode, color: '#007ACC' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Jupyter Notebook', icon: SiJupyter, color: '#F37726' },
      { name: 'Puppeteer', color: '#06B6D4' },
    ],
  },
];

export type Project = {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: 'Expense Tracker & Loan Recommendation System',
    description:
      'A full-stack personal finance platform where users can track expenses, manage budgets, and receive personalized loan recommendations based on credit score analysis.',
    features: [
      'Expense Tracking',
      'Budget Management',
      'Loan Recommendation',
      'REST APIs',
      'MongoDB',
      'Responsive UI',
      'Web Scraping',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
    liveUrl: 'https://loan-suggestions-and-tracker.vercel.app/',
    githubUrl: 'https://github.com/anjaliSharma8',
    accent: '#6366F1',
  },
  {
    title: 'E-Commerce Customer Segmentation System',
    description:
      'Machine Learning project that segments customers using K-Means and Agglomerative Clustering to identify customer purchasing patterns and generate business insights.',
    features: [
      'Data Cleaning',
      'Feature Engineering',
      'PCA',
      'K-Means',
      'Agglomerative Clustering',
      'Silhouette Analysis',
      'Business Insights',
    ],
    tech: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'Matplotlib'],
    githubUrl: 'https://github.com/anjaliSharma8/E-commerce-Customer-Segmentation',
    accent: '#8B5CF6',
  },
  {
    title: 'CreditWise – Loan Approval Prediction',
    description:
      'Machine learning model that predicts loan approval using Logistic Regression, KNN, and Naive Bayes after data preprocessing and feature engineering.',
    features: ['Logistic Regression', 'KNN', 'Naive Bayes', 'Preprocessing', 'Feature Engineering'],
    tech: ['Python', 'Scikit-Learn', 'Pandas'],
    githubUrl: 'https://github.com/anjaliSharma8',
    accent: '#06B6D4',
  },
];

export type Achievement = {
  title: string;
  description: string;
  icon: string;
};

export const achievements: Achievement[] = [
  {
    title: '100+ LeetCode Problems Solved',
    description: 'Strong foundation in Data Structures & Algorithms with consistent problem-solving practice.',
    icon: 'code',
  },
  {
    title: 'Multiple Hackathon Participant',
    description: 'Built real-world solutions under time pressure across several hackathons.',
    icon: 'trophy',
  },
  {
    title: 'Class Representative',
    description: 'Elected to represent peers — leadership, communication, and responsibility.',
    icon: 'users',
  },
  {
    title: 'J&K Top Position Holder — Class 12',
    description: 'Top position holder in Jammu & Kashmir for Class 12 board examinations.',
    icon: 'star',
  },
  {
    title: 'Active Member of PICToreal Club',
    description: 'Contributing to the photography & creative arts club at PICT.',
    icon: 'camera',
  },
];

export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

export const stats: Stat[] = [
  { label: 'LeetCode Problems Solved', value: 100, suffix: '+' },
  { label: 'CGPA', value: 9.35, suffix: '/10' },
  { label: 'Projects Built', value: 3, suffix: '+' },
  { label: 'Hackathons Participated', value: 5, suffix: '+' },
];

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const contact = {
  email: 'sharmaanjali99622@gmail.com',
  phone: '+91 6006406862',
  github: 'https://github.com/anjaliSharma8',
  linkedin: 'https://www.linkedin.com/in/anjali-sharma-75a155337/',
  resume: '#',
};

export const typingRoles = [
  'Full Stack Developer',
  'Machine Learning Engineer',
  'React Developer',
  'Backend Developer',
  'Problem Solver',
];
