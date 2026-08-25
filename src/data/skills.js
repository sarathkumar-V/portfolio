export const skillCategories = [
  {
    title: 'Frontend Development',
    subtitle: 'Building responsive, high-performance & accessible user interfaces',
    skills: [
      { name: 'React.js', level: 90, iconKey: 'react', color: '#00D9FF', description: 'Component architecture, Hooks, Custom State, Virtual DOM optimization' },
      { name: 'JavaScript (ES6+) ', level: 92, iconKey: 'javascript', color: '#F7DF1E', description: 'Async/Await, Closures, Prototypes, Array methods, DOM manipulation' },
      { name: 'Tailwind CSS', level: 94, iconKey: 'tailwind', color: '#38BDF8', description: 'Utility-first styling, Responsive layouts, Custom themes, Dark mode' },
      { name: 'HTML5 & CSS3', level: 95, iconKey: 'htmlcss', color: '#E34F26', description: 'Semantic structure, Flexbox, CSS Grid, Keyframe animations' },
      { name: 'Three.js / 3D Web', level: 75, iconKey: 'three', color: '#FFFFFF', description: 'React Three Fiber, 3D Canvas, Shaders, Orbit Controls & Lighting' }
    ]
  },
  {
    title: 'Backend Development',
    subtitle: 'Developing scalable server logic, RESTful APIs and microservices',
    skills: [
      { name: 'Node.js', level: 85, iconKey: 'nodejs', color: '#22C55E', description: 'Event loop, Non-blocking I/O, NPM ecosystem, Server-side scripts' },
      { name: 'Express.js', level: 88, iconKey: 'express', color: '#F1F5F9', description: 'Routing, Custom Middleware, Request validation, Error handling' },
      { name: 'RESTful API Architecture', level: 90, iconKey: 'api', color: '#FF6C37', description: 'Endpoint design, JSON serialization, HTTP status codes, CRUD operations' },
      { name: 'JWT & Auth Workflows', level: 82, iconKey: 'jwt', color: '#EC4899', description: 'Token-based authentication, Password hashing (bcrypt), Protected routes' }
    ]
  },
  {
    title: 'Database Systems',
    subtitle: 'Designing structured schemas, documents and optimized data pipelines',
    skills: [
      { name: 'MongoDB', level: 88, iconKey: 'mongodb', color: '#10B981', description: 'Document stores, Aggregation framework, Indexing, Atlas cluster' },
      { name: 'Mongoose ODM', level: 87, iconKey: 'mongoose', color: '#EF4444', description: 'Schema validation, Middleware hooks, Population & virtuals' },
      { name: 'MySQL', level: 80, iconKey: 'mysql', color: '#4479A1', description: 'Relational data modeling, Joins, Primary/Foreign keys, ACID queries' }
    ]
  },
  {
    title: 'Tools & DevOps',
    subtitle: 'Modern developer workflow, version control and testing utilities',
    skills: [
      { name: 'Git & GitHub', level: 90, iconKey: 'gitgithub', color: '#F05032', description: 'Version control, Branching workflows, PRs, Merge conflict resolution' },
      { name: 'Postman', level: 88, iconKey: 'postman', color: '#FF6C37', description: 'API testing, Request collections, Environment variables, Auth mocking' },
      { name: 'VS Code & Vite', level: 92, iconKey: 'vscodevite', color: '#646CFF', description: 'Rapid bundling, Debugging, Linting, Extensions, Hot Module Reload' }
    ]
  }
];

// Tech nodes specifically for the 3D interactive orbit / sphere
export const orbitSkills = [
  { id: 'react', name: 'React.js', iconKey: 'react', tag: 'UI Library', color: '#00D9FF', description: 'Building dynamic and component-based user interfaces with modern React hooks & state.' },
  { id: 'nodejs', name: 'Node.js', iconKey: 'nodejs', tag: 'Runtime', color: '#22C55E', description: 'Asynchronous event-driven server runtime for building fast & scalable backend services.' },
  { id: 'mongodb', name: 'MongoDB', iconKey: 'mongodb', tag: 'NoSQL Database', color: '#10B981', description: 'High-performance document database with flexible JSON schemas & aggregation pipelines.' },
  { id: 'express', name: 'Express.js', iconKey: 'express', tag: 'Web Framework', color: '#F1F5F9', description: 'Fast, unopinionated, minimalist web framework for Node.js RESTful API endpoints.' },
  { id: 'javascript', name: 'JavaScript', iconKey: 'javascript', tag: 'Core Language', color: '#F7DF1E', description: 'Modern ES6+ syntax, asynchronous async/await programming and dynamic DOM manipulations.' },
  { id: 'tailwind', name: 'Tailwind CSS', iconKey: 'tailwind', tag: 'CSS Framework', color: '#38BDF8', description: 'Rapid styling with modern utility-first classes, fluid layouts and dark themes.' },
  { id: 'html', name: 'HTML5', iconKey: 'html', tag: 'Markup', color: '#E34F26', description: 'Semantic modern web layout, accessible document structure and SEO best practices.' },
  { id: 'css', name: 'CSS3', iconKey: 'css', tag: 'Styling', color: '#1572B6', description: 'Responsive layouts, Grid, Flexbox, keyframe animations and smooth transitions.' },
  { id: 'mysql', name: 'MySQL', iconKey: 'mysql', tag: 'Relational DB', color: '#4479A1', description: 'Structured SQL databases with relational integrity, schema normalization and ACID queries.' },
  { id: 'github', name: 'GitHub', iconKey: 'github', tag: 'Collaboration', color: '#F8FAFC', description: 'Code hosting, version control, pull request workflows and developer collaboration.' },
  { id: 'git', name: 'Git', iconKey: 'git', tag: 'VCS', color: '#F05032', description: 'Distributed version control system for robust tracking and codebase management.' },
  { id: 'postman', name: 'Postman', iconKey: 'postman', tag: 'API Platform', color: '#FF6C37', description: 'API designing, mocking, debugging, automated endpoint validation and testing.' },
  { id: 'vite', name: 'Vite', iconKey: 'vite', tag: 'Build Tool', color: '#646CFF', description: 'Next-generation frontend tooling with lightning-fast Hot Module Replacement (HMR).' },
  { id: 'jwt', name: 'JWT Auth', iconKey: 'jwt', tag: 'Security', color: '#EC4899', description: 'Industry standard RFC 7519 JSON Web Tokens for stateless and secure authorization.' }
];
