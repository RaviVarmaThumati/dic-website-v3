export const companyStats = [
  { number: '36', label: 'years of expertise' },
  { number: '750+', label: 'IT professionals' },
  { number: '4,200+', label: 'success stories' },
  { number: '30+', label: 'industries covered' }
];

export const clientLogos = [
  { name: 'NASA', image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?crop=entropy&cs=srgb&fm=jpg&q=85&w=150' },
  { name: 'Walmart', image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?crop=entropy&cs=srgb&fm=jpg&q=85&w=150' },
  { name: 'eBay', image: 'https://images.unsplash.com/photo-1573166364366-3f4f8b1857ea?crop=entropy&cs=srgb&fm=jpg&q=85&w=150' },
  { name: 'Deloitte', image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?w=150' },
  { name: 'IBM', image: 'https://images.pexels.com/photos/9304669/pexels-photo-9304669.jpeg?w=150' },
  { name: 'Nestlé', image: 'https://images.unsplash.com/photo-1536148935331-408321065b18?crop=entropy&cs=srgb&fm=jpg&q=85&w=150' }
];

export const services = [
  {
    id: 'software-development',
    name: 'Software development',
    description: 'A software development company with 36 years of business excellence, we can engineer reliable, scalable and secure software solutions for any OS, browser and device. We bring together deep industry expertise and the latest IT advancements to deliver custom solutions and products that perfectly fit the needs and behavior of their users.',
    subServices: [
      { name: 'Software consulting', link: '#' },
      { name: 'Custom software development', link: '#' },
      { name: 'Software development outsourcing', link: '#' },
      { name: 'Software product development', link: '#' },
      { name: 'Team augmentation', link: '#' },
      { name: 'Cloud application development', link: '#' },
      { name: 'Legacy software modernization', link: '#' },
      { name: 'Post-launch support', link: '#' }
    ]
  },
  {
    id: 'it-consulting',
    name: 'IT consulting',
    description: 'As an IT consulting company, we help enterprises digitally transform their operations, unlock new revenue streams, and scale up IT capabilities to meet business objectives. We assess IT infrastructure, create roadmaps, and deliver solutions that drive measurable business value.',
    subServices: [
      { name: 'Digital transformation consulting', link: '#' },
      { name: 'IT strategy consulting', link: '#' },
      { name: 'Enterprise architecture consulting', link: '#' },
      { name: 'IT project consulting', link: '#' }
    ]
  },
  {
    id: 'application-services',
    name: 'Application services',
    description: 'We provide comprehensive application services including development, modernization, integration, and support to help businesses optimize their software landscape and achieve operational excellence.',
    subServices: [
      { name: 'Application development', link: '#' },
      { name: 'Application modernization', link: '#' },
      { name: 'Application integration', link: '#' },
      { name: 'Application support', link: '#' }
    ]
  },
  {
    id: 'testing-qa',
    name: 'Testing & QA',
    description: 'Our testing and QA services ensure your software products meet the highest quality standards. We provide comprehensive testing solutions including functional, performance, security, and usability testing.',
    subServices: [
      { name: 'QA consulting', link: '#' },
      { name: 'Test automation', link: '#' },
      { name: 'Security testing', link: '#' },
      { name: 'Performance testing', link: '#' }
    ]
  },
  {
    id: 'data-analytics',
    name: 'Data analytics',
    description: 'Transform your data into actionable insights. Our data analytics services help you make data-driven decisions, optimize operations, and discover new business opportunities through advanced analytics and AI.',
    subServices: [
      { name: 'Big data consulting', link: '#' },
      { name: 'Business intelligence', link: '#' },
      { name: 'Data science', link: '#' },
      { name: 'AI and machine learning', link: '#' }
    ]
  },
  {
    id: 'help-desk',
    name: 'Help desk services',
    description: 'Ensure seamless IT operations with our help desk services. We provide 24/7 support, incident management, and user assistance to keep your business running smoothly.',
    subServices: [
      { name: 'IT help desk', link: '#' },
      { name: 'Service desk', link: '#' },
      { name: 'IT support outsourcing', link: '#' }
    ]
  },
  {
    id: 'infrastructure',
    name: 'Infrastructure services',
    description: 'Build and maintain robust IT infrastructure that supports your business goals. From cloud migration to infrastructure optimization, we deliver reliable and scalable infrastructure solutions.',
    subServices: [
      { name: 'Cloud consulting', link: '#' },
      { name: 'Infrastructure consulting', link: '#' },
      { name: 'DevOps services', link: '#' }
    ]
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity services',
    description: 'Protect your business from cyber threats with our comprehensive cybersecurity services. We help you build secure systems, comply with regulations, and respond to security incidents.',
    subServices: [
      { name: 'Security consulting', link: '#' },
      { name: 'Penetration testing', link: '#' },
      { name: 'Security audit', link: '#' },
      { name: 'Compliance consulting', link: '#' }
    ]
  }
];

export const healthcareIndustries = [
  { name: 'Healthcare providers', icon: 'Hospital', link: '#' },
  { name: 'Medical devices & diagnostics', icon: 'Activity', link: '#' },
  { name: 'Medical laboratories', icon: 'TestTube', link: '#' },
  { name: 'Biotech & pharma', icon: 'Pill', link: '#' },
  { name: 'Healthcare payers', icon: 'FileText', link: '#' }
];

export const financeIndustries = [
  { name: 'Banking', icon: 'Building', link: '#' },
  { name: 'Insurance', icon: 'Shield', link: '#' },
  { name: 'Lending', icon: 'Wallet', link: '#' },
  { name: 'Investment', icon: 'TrendingUp', link: '#' },
  { name: 'Payments', icon: 'CreditCard', link: '#' }
];

export const heroIndustries = [
  { name: 'Healthcare', active: true },
  { name: 'Insurance', active: false },
  { name: 'Lending', active: false },
  { name: 'Investment', active: false },
  { name: 'More industries', active: false }
];

export const aboutCompany = {
  title: 'About ScienceSoft',
  founded: '1989',
  description: 'Since 1989. For millions of users. We are responsible for delivering top-quality, secure, and adaptable digital solutions that satisfy the needs of today and unlock the opportunities of tomorrow.',
  mission: 'We empower businesses through innovative IT solutions, helping them achieve digital transformation and sustainable growth.',
  values: [
    'Excellence in delivery',
    'Customer-centric approach',
    'Continuous innovation',
    'Transparency and integrity'
  ]
};

export const footerLinks = {
  company: [
    { name: 'For journalists', link: '#' },
    { name: 'Job Opportunities', link: '#' },
    { name: 'Privacy Policy', link: '#' },
    { name: 'Terms of Use', link: '#' }
  ],
  contact: {
    address: '5900 S. Lake Forest Drive Suite 300, McKinney, Dallas area, TX 75070',
    email: 'contact@scnsoft.com',
    phones: ['+1 214 306 6837', '+1 972 454 4730']
  }
};