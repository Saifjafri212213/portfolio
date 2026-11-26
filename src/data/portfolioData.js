/**
 * Editable portfolio content for "Gravity Switch" — Saif Ullah Jafri.
 * Keep descriptions editable here. Only add URLs to `links` arrays once verified.
 */

export const portfolioData = {
  brand: {
    title: 'GRAVITY SWITCH',
    name: 'Saif Ullah Jafri',
    role: 'Full-Stack Developer',
    scrollHint: 'Scroll to shift gravity',
    location: 'Ghaziabad, Uttar Pradesh',
  },

  skills: {
    cubeLabel: 'Skills',
    eyebrow: '02 / STACK',
    heading: 'Full-Stack Engineering',
    summary:
      'Building full-stack JavaScript web applications from database schema and REST/GraphQL APIs to interactive React interfaces.',
    core: [
      {
        name: 'JavaScript',
        detail: 'Asynchronous workflows, DOM architecture, ES6+ modules, and client-server application logic.',
      },
      {
        name: 'React',
        detail: 'Component systems, custom hooks, stateful interfaces, and responsive client-side views.',
      },
      {
        name: 'Node.js',
        detail: 'Backend runtime for API services, authentication flows, scraping pipelines, and server logic.',
      },
      {
        name: 'Express.js',
        detail: 'Routing, middleware, role-based access control, JWT authentication, and RESTful endpoints.',
      },
      {
        name: 'MongoDB',
        detail: 'Schema design with Mongoose, MongoDB Atlas deployments, CRUD operations, and aggregation.',
      },
    ],
    additional: [
      'TypeScript',
      'C++ (DSA)',
      'Python',
      'Tailwind CSS',
      'EJS',
      'GraphQL',
      'JWT & bcrypt',
      'Git & GitHub',
    ],
  },

  projects: {
    cubeLabel: 'Projects',
    eyebrow: '03 / SELECTED WORK',
    heading: 'Featured Projects',
    summary:
      'Production-minded full-stack builds focused on multi-platform data aggregation, role-based booking logic, and clean user workflows.',
    items: [
      {
        id: 'coderank',
        title: 'CodeRank',
        subtitle: 'Competitive Programming Leaderboards',
        stack: ['React', 'Express.js', 'MongoDB', 'GraphQL / REST', 'Cheerio', 'JWT', 'bcrypt'],
        description:
          'A React, Express, and MongoDB campus platform featuring separate LeetCode, Codeforces, and CodeChef leaderboards, academic filters, JWT authentication, and bcrypt password hashing. Integrates GraphQL/REST APIs and Cheerio scraping alongside a CSES practice arena with progress tracking and contest schedules.',
        links: [
          { label: 'Live Demo', url: 'https://frontend-mocha-three-82.vercel.app' },
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/Student_tracking_system' },
        ],
      },
      {
        id: 'campus-booking',
        title: 'Campus Event & Venue Booking Management System',
        subtitle: 'Role-Based Scheduling & Utilization Platform',
        stack: ['Node.js', 'Express.js', 'EJS', 'MongoDB Atlas'],
        description:
          'A Node.js, Express, EJS, and MongoDB Atlas application with organizer and venue-manager roles. Prevents overlapping bookings and maintenance slots, suggests alternative venues or times, and provides utilization and revenue dashboards with QR-coded booking passes.',
        links: [
          { label: 'Live Demo', url: 'https://venue-booking-ashen.vercel.app' },
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/Venue_Booking' },
        ],
      },
    ],
    miniSection: {
      eyebrow: 'MINI PROJECTS',
      heading: 'Mini Projects',
      summary:
        'Focused JavaScript and React utilities built to practice API fetching, DOM manipulation, theme switching, and interactive UI state.',
    },
    miniItems: [
      {
        id: 'weather-report',
        title: 'Weather Report',
        subtitle: 'Live City Weather Lookup',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeather API'],
        description:
          'Fetches real-time city weather conditions from the OpenWeatherMap REST API using async/await and updates the interface dynamically.',
        links: [
          { label: 'Live Demo', url: 'https://weather-report-rosy.vercel.app' },
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/Weather-report' },
        ],
      },
      {
        id: 'calculator',
        title: 'Calculator',
        subtitle: 'Interactive Arithmetic Utility',
        stack: ['HTML5', 'CSS3', 'JavaScript'],
        description:
          'A clean browser calculator supporting multi-digit expression input, clear/reset controls, and error-handled arithmetic evaluation.',
        links: [
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/calculator' },
        ],
      },
      {
        id: 'dark-theme',
        title: 'Dark Theme Switcher',
        subtitle: 'Dynamic Color & Theme Toggle',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
        description:
          'Lightweight interactive theme-toggling mini app demonstrating live DOM style updates and click-driven color state switching.',
        links: [
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/Dark-Theme' },
        ],
      },
      {
        id: 'github-search',
        title: 'GitHub Search App',
        subtitle: 'Developer Profile Lookup',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub REST API'],
        description:
          'Searches GitHub users by username via the GitHub REST API and renders profile data asynchronously in the browser.',
        links: [
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/Github-Search-APi' },
        ],
      },
      {
        id: 'todo-list',
        title: 'To-Do List',
        subtitle: 'Task Capture & Removal',
        stack: ['HTML5', 'CSS3', 'JavaScript', 'DOM Manipulation'],
        description:
          'Minimal task manager for adding tasks with empty-input validation, prepending new items to the list, and removing completed tasks.',
        links: [
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/ToDo-list' },
        ],
      },
      {
        id: 'showtime-tv-finder',
        title: 'ShowTime — TV Show Finder',
        subtitle: 'TVmaze API Browser',
        stack: ['React', 'JavaScript', 'TVmaze API'],
        description:
          'A React app to browse shows, search titles by name via the TVmaze API, and open show detail pages with cast listings.',
        links: [
          { label: 'Live Demo', url: 'https://tv-show-finder-delta.vercel.app' },
          { label: 'GitHub', url: 'https://github.com/Saifjafri212213/ps6-tv-show-finder' },
        ],
      },
    ],
  },

  about: {
    eyebrow: '01 / ABOUT',
    heading: 'Engineering with structure, physics, and clarity.',
    paragraphs: [
      "I'm Saif Ullah Jafri, a 2nd-year B.Tech Computer Science and Engineering student at Hi-Tech Institute of Engineering and Technology, Ghaziabad (Class of 2029), and a full-stack JavaScript developer.",
      'I build end-to-end web applications with React, Node.js, Express.js, and MongoDB, solve data structures and algorithms problems in C++, and explore applying AI/ML to real-world problems.',
    ],
    details: [
      { label: 'Focus', value: 'Full-Stack Web Development & Applied AI/ML' },
      { label: 'Degree', value: 'B.Tech CSE — Expected 2029' },
      { label: 'Location', value: 'Ghaziabad, Uttar Pradesh' },
    ],
    contact: {
      email: 'saifullah.jafri437@gmail.com',
      phone: '+91 73883 32488',
      handles: [
        { label: 'GitHub', value: 'Saifjafri212213', url: '' },
        { label: 'LinkedIn', value: 'Saif Ullah Jafri', url: '' },
        { label: 'LeetCode', value: 'saifullahjafri', url: '' },
      ],
    },
  },

  contact: {
    eyebrow: '06 / CONTACT',
    heading: 'Get in touch directly.',
    summary:
      'Open to full-stack development roles, internships, and open-source collaboration. Reach out by email, phone, or compose a message below.',
    email: 'saifullah.jafri437@gmail.com',
    phone: '+91 73883 32488',
    location: 'Ghaziabad, Uttar Pradesh',
    handles: [
      { label: 'GitHub', value: 'Saifjafri212213', url: '' },
      { label: 'LinkedIn', value: 'Saif Ullah Jafri', url: '' },
      { label: 'LeetCode', value: 'saifullahjafri', url: '' },
    ],
  },

  openSource: {
    eyebrow: '04 / OPEN SOURCE',
    heading: 'Four merged pull requests across Silex and Budibase.',
    summary:
      'Contributing production fixes and UI/UX improvements to open-source web builders and internal-tool platforms.',
    contributions: [
      {
        project: 'Silex',
        countLabel: '2 Merged PRs',
        timeframe: 'Oct – Nov 2026',
        prs: ['#1921', '#1939'],
        description:
          'Fixed style-manager display options and corrected Liquid slice-filter behavior across template rendering.',
      },
      {
        project: 'Budibase',
        countLabel: '2 Merged PRs',
        timeframe: 'Oct – Nov 2026',
        prs: ['#19837', '#19912'],
        description:
          'Added scroll-based pagination to group user assignment and made workspace search responsive on narrow screens.',
      },
    ],
  },

  certifications: {
    eyebrow: '05 / CERTIFICATIONS',
    heading: 'Verified technical credentials.',
    summary:
      'Industry certifications validating database engineering, querying, and production fundamentals.',
    items: [
      {
        id: 'mongodb-crud',
        title: 'CRUD Operations Certification',
        issuer: 'MongoDB, Inc.',
        issued: 'June 2026',
        skills: ['MongoDB', 'CRUD Operations', 'Document Modeling', 'Querying'],
        description:
          'Validated proficiency in creating, querying, updating, and managing document-based data in MongoDB.',
        // Drop your certificate image at public/certificates/mongodb-crud.png (or update this path/URL)
        imageUrl: '/certificates/mongodb-crud.png',
        credentialUrl:
          'https://ti-user-certificates.s3.amazonaws.com/ae62dcd7-abdc-4e90-a570-83eccba49043/9a52c810-d014-4e0e-9602-d57d31ae4b79-saif-ullah-jafri-481762e4-3dd9-4caa-aeb9-edb0674d7516-certificate.pdf',
      },
    ],
  },
};
