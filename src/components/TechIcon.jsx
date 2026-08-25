import React from 'react';
import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiHtml5,
  SiCss3,
  SiThreedotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiMysql,
  SiPostgresql,
  SiGit,
  SiGithub,
  SiPostman,
  SiVite,
  SiVisualstudiocode,
  SiJsonwebtokens,
  SiBootstrap,
  SiFramer,
  SiRedux,
  SiNextdotjs,
  SiDocker,
  SiFirebase,
  SiVercel,
  SiNetlify,
  SiNpm,
  SiFigma,
  SiGraphql,
  SiSass,
  SiLinux,
  SiOpenapiinitiative
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { Code, Server } from 'lucide-react';

export const techIconMap = {
  // Single Technologies
  react: { icon: SiReact, color: '#00D9FF', label: 'React.js' },
  javascript: { icon: SiJavascript, color: '#F7DF1E', label: 'JavaScript' },
  typescript: { icon: SiTypescript, color: '#3178C6', label: 'TypeScript' },
  tailwind: { icon: SiTailwindcss, color: '#38BDF8', label: 'Tailwind CSS' },
  html: { icon: SiHtml5, color: '#E34F26', label: 'HTML5' },
  css: { icon: SiCss3, color: '#1572B6', label: 'CSS3' },
  three: { icon: SiThreedotjs, color: '#FFFFFF', label: 'Three.js' },
  nodejs: { icon: SiNodedotjs, color: '#22C55E', label: 'Node.js' },
  node: { icon: SiNodedotjs, color: '#22C55E', label: 'Node.js' },
  express: { icon: SiExpress, color: '#F1F5F9', label: 'Express.js' },
  mongodb: { icon: SiMongodb, color: '#10B981', label: 'MongoDB' },
  mongo: { icon: SiMongodb, color: '#10B981', label: 'MongoDB' },
  mongoose: { icon: SiMongoose, color: '#EF4444', label: 'Mongoose ODM' },
  mysql: { icon: SiMysql, color: '#4479A1', label: 'MySQL' },
  postgresql: { icon: SiPostgresql, color: '#4169E1', label: 'PostgreSQL' },
  git: { icon: SiGit, color: '#F05032', label: 'Git' },
  github: { icon: SiGithub, color: '#F8FAFC', label: 'GitHub' },
  postman: { icon: SiPostman, color: '#FF6C37', label: 'Postman' },
  vite: { icon: SiVite, color: '#646CFF', label: 'Vite' },
  vscode: { icon: SiVisualstudiocode, color: '#007ACC', label: 'VS Code' },
  jwt: { icon: SiJsonwebtokens, color: '#EC4899', label: 'JWT Auth' },
  auth: { icon: SiJsonwebtokens, color: '#EC4899', label: 'JWT Auth' },
  api: { icon: TbApi, color: '#FF6C37', label: 'REST API' },
  restapi: { icon: TbApi, color: '#FF6C37', label: 'RESTful API' },
  bootstrap: { icon: SiBootstrap, color: '#7952B3', label: 'Bootstrap' },
  framer: { icon: SiFramer, color: '#0055FF', label: 'Framer Motion' },
  redux: { icon: SiRedux, color: '#764ABC', label: 'Redux' },
  nextjs: { icon: SiNextdotjs, color: '#FFFFFF', label: 'Next.js' },
  docker: { icon: SiDocker, color: '#2496ED', label: 'Docker' },
  firebase: { icon: SiFirebase, color: '#FFCA28', label: 'Firebase' },
  vercel: { icon: SiVercel, color: '#FFFFFF', label: 'Vercel' },
  netlify: { icon: SiNetlify, color: '#00C7B7', label: 'Netlify' },
  npm: { icon: SiNpm, color: '#CB3837', label: 'NPM' },
  figma: { icon: SiFigma, color: '#F24E1E', label: 'Figma' },
  graphql: { icon: SiGraphql, color: '#E10098', label: 'GraphQL' },
  sass: { icon: SiSass, color: '#CC6699', label: 'Sass' },
  linux: { icon: SiLinux, color: '#FCC624', label: 'Linux' },

  // Dual / Composite Skills with authentic paired original icons
  htmlcss: {
    isDual: true,
    icons: [SiHtml5, SiCss3],
    colors: ['#E34F26', '#1572B6'],
    label: 'HTML5 & CSS3'
  },
  gitgithub: {
    isDual: true,
    icons: [SiGit, SiGithub],
    colors: ['#F05032', '#F8FAFC'],
    label: 'Git & GitHub'
  },
  vscodevite: {
    isDual: true,
    icons: [SiVisualstudiocode, SiVite],
    colors: ['#007ACC', '#646CFF'],
    label: 'VS Code & Vite'
  }
};

export default function TechIcon({
  name,
  className = "w-5 h-5",
  style = {},
  showColor = true,
  ...props
}) {
  const rawKey = String(name || '').toLowerCase().trim();
  const cleanKey = rawKey.replace(/[^a-z0-9]/g, '');

  // Exact match attempt
  let match = techIconMap[rawKey] || techIconMap[cleanKey];

  // Fuzzy / Composite heuristics
  if (!match) {
    if ((cleanKey.includes('html') && cleanKey.includes('css')) || rawKey.includes('html5 & css3')) {
      match = techIconMap.htmlcss;
    } else if ((cleanKey.includes('git') && cleanKey.includes('github')) || rawKey.includes('git & github')) {
      match = techIconMap.gitgithub;
    } else if ((cleanKey.includes('code') || cleanKey.includes('vscode')) && (cleanKey.includes('vite') || rawKey.includes('vs code & vite'))) {
      match = techIconMap.vscodevite;
    } else if (cleanKey.includes('react')) {
      match = techIconMap.react;
    } else if (cleanKey.includes('node')) {
      match = techIconMap.nodejs;
    } else if (cleanKey.includes('mongoose')) {
      match = techIconMap.mongoose;
    } else if (cleanKey.includes('mongo')) {
      match = techIconMap.mongodb;
    } else if (cleanKey.includes('express')) {
      match = techIconMap.express;
    } else if (cleanKey.includes('script') || cleanKey.includes('js') || cleanKey.includes('es6')) {
      match = techIconMap.javascript;
    } else if (cleanKey.includes('type') || cleanKey.includes('ts')) {
      match = techIconMap.typescript;
    } else if (cleanKey.includes('tailwind')) {
      match = techIconMap.tailwind;
    } else if (cleanKey.includes('html')) {
      match = techIconMap.html;
    } else if (cleanKey.includes('css')) {
      match = techIconMap.css;
    } else if (cleanKey.includes('three') || cleanKey.includes('3d')) {
      match = techIconMap.three;
    } else if (cleanKey.includes('postgres')) {
      match = techIconMap.postgresql;
    } else if (cleanKey.includes('mysql') || cleanKey.includes('sql')) {
      match = techIconMap.mysql;
    } else if (cleanKey.includes('github')) {
      match = techIconMap.github;
    } else if (cleanKey.includes('git')) {
      match = techIconMap.git;
    } else if (cleanKey.includes('postman')) {
      match = techIconMap.postman;
    } else if (cleanKey.includes('vite')) {
      match = techIconMap.vite;
    } else if (cleanKey.includes('vscode') || cleanKey.includes('code')) {
      match = techIconMap.vscode;
    } else if (cleanKey.includes('auth') || cleanKey.includes('jwt') || cleanKey.includes('token')) {
      match = techIconMap.jwt;
    } else if (cleanKey.includes('api') || cleanKey.includes('rest') || cleanKey.includes('http')) {
      match = techIconMap.api;
    } else if (cleanKey.includes('boot')) {
      match = techIconMap.bootstrap;
    } else if (cleanKey.includes('framer') || cleanKey.includes('motion')) {
      match = techIconMap.framer;
    } else if (cleanKey.includes('redux')) {
      match = techIconMap.redux;
    } else if (cleanKey.includes('next')) {
      match = techIconMap.nextjs;
    } else if (cleanKey.includes('docker')) {
      match = techIconMap.docker;
    } else if (cleanKey.includes('fire')) {
      match = techIconMap.firebase;
    } else if (cleanKey.includes('vercel')) {
      match = techIconMap.vercel;
    } else if (cleanKey.includes('netlify')) {
      match = techIconMap.netlify;
    } else if (cleanKey.includes('npm')) {
      match = techIconMap.npm;
    } else if (cleanKey.includes('figma')) {
      match = techIconMap.figma;
    }
  }

  // Handle Dual Icons
  if (match && match.isDual) {
    const [IconA, IconB] = match.icons;
    const [colorA, colorB] = match.colors;
    return (
      <span className="inline-flex items-center gap-1 shrink-0" style={style} {...props}>
        <IconA
          className={className}
          style={{ color: showColor ? colorA : undefined }}
        />
        <IconB
          className={className}
          style={{ color: showColor ? colorB : undefined }}
        />
      </span>
    );
  }

  // Handle Single Icon
  const IconComponent = match ? match.icon : Code;
  const iconColor = showColor && match ? match.color : undefined;

  return (
    <IconComponent
      className={className}
      style={{ color: iconColor, ...style }}
      {...props}
    />
  );
}
