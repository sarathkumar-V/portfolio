export const projects = [
  {
    id: 1,
    title: 'Navi Drop Taxi',
    subtitle: 'Full Stack On-Demand Cab Booking System',
    desc: 'An online taxi booking application built to provide users with a simple, seamless and responsive taxi booking experience with real-time fare calculation and instant trip confirmations.',
    longDesc: 'Engineered with React.js and Tailwind CSS for the client application and Node.js/Express for booking logic. Features instantaneous tariff calculation for one-way and round trips, vehicle category selection, driver dispatch workflows, and responsive cross-device mobile booking.',
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/sarathkumar-V',
    live: 'https://github.com/sarathkumar-V/navi-drop-taxi',
    category: 'Full Stack',
    accentColor: '#00D9FF',
    metrics: [
      { label: 'Booking Speed', value: '< 2 mins' },
      { label: 'Responsive', value: '100%' },
      { label: 'Architecture', value: 'REST API' }
    ],
    features: [
      'Instant one-way & round-trip fare estimator',
      'Interactive vehicle selection & fleet preview',
      'Automated trip confirmation & driver dispatch',
      'Mobile-first responsive booking interface'
    ],
    mockup: {
      type: 'browser',
      header: 'navidroptaxi.com/book',
      badge: 'Live Application',
      previewTheme: 'from-cyan-500/20 via-slate-900 to-blue-900/40'
    }
  },
  {
    id: 2,
    title: 'SJ Tours & Travels',
    subtitle: 'Interactive Travel & Tourism Platform',
    desc: 'A responsive tourism and travel website designed to showcase premium travel services, holiday packages, and popular destinations with rich visual presentation.',
    longDesc: 'Crafted with clean semantic HTML5, modern CSS3 styling, and JavaScript interactivity. Delivers engaging destination showcases, dynamic itinerary galleries, customized holiday inquiry workflows, and frictionless contact touchpoints.',
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript', 'Responsive UI'],
    github: 'https://github.com/sarathkumar-V',
    live: 'https://github.com/sarathkumar-V/sj-tours-and-travels',
    category: 'Frontend',
    accentColor: '#6366F1',
    metrics: [
      { label: 'Tour Packages', value: '25+' },
      { label: 'Performance', value: '98/100' },
      { label: 'Cross-Browser', value: 'Supported' }
    ],
    features: [
      'Curated holiday package catalog with price filters',
      'Destination highlights with interactive photo galleries',
      'Direct WhatsApp and dynamic booking contact forms',
      'Smooth scroll navigation and responsive breakpoints'
    ],
    mockup: {
      type: 'browser',
      header: 'sjtoursandtravels.com',
      badge: 'Client Platform',
      previewTheme: 'from-indigo-500/20 via-slate-900 to-purple-900/40'
    }
  },
  {
    id: 3,
    title: 'Modern Task Management App',
    subtitle: 'Productivity & State Management Suite',
    desc: 'A responsive task management application built with React.js, featuring real-time task tracking, priority filtering, and persistent state storage.',
    longDesc: 'Implemented with component-based React architecture, custom hooks, and dynamic filtering. Allows users to organize daily sprints, set priority flags, track completion metrics, and retain data seamlessly across browser sessions.',
    tech: ['React.js', 'JavaScript ES6+', 'CSS Modules', 'LocalStorage', 'Framer Motion'],
    github: 'https://github.com/sarathkumar-V',
    live: 'https://github.com/sarathkumar-V/react-todo-app',
    category: 'React App',
    accentColor: '#10B981',
    metrics: [
      { label: 'State Sync', value: 'Instant' },
      { label: 'Bundle Size', value: '< 45kb' },
      { label: 'Offline Ready', value: 'Yes' }
    ],
    features: [
      'Categorized task lists: Pending, In-Progress, Completed',
      'Priority tags (High, Medium, Low) with visual indicators',
      'Persistent local browser storage with zero data loss',
      'Micro-animations for task completion and removal'
    ],
    mockup: {
      type: 'browser',
      header: 'taskflow.sarath.dev',
      badge: 'React Utility',
      previewTheme: 'from-emerald-500/20 via-slate-900 to-teal-900/40'
    }
  }
];
