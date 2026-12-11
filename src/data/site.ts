import {
  Boxes,
  Bot,
  Gamepad2,
  Globe,
  Layers,
  Layout,
  LifeBuoy,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  items: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: 'custom-software-engineering',
    title: 'Custom Software Engineering',
    short: 'Purpose-built applications designed around your exact operational requirements.',
    description:
      'We design and develop software applications tailored to specific business requirements. From internal business tools to complex multi-component applications, our focus is on creating maintainable, reliable and practical solutions.',
    items: [
      'Business management systems',
      'Inventory management',
      'Asset management',
      'Database-driven applications',
      'Internal administration platforms',
      'Custom workflow applications',
      'Desktop and cross-platform applications',
    ],
    icon: Layers,
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    short: 'Modern websites and web applications with reliable, professional user experiences.',
    description:
      'We develop modern websites and web applications that provide useful functionality, professional presentation and reliable user experiences.',
    items: [
      'Corporate websites',
      'Web applications',
      'Customer portals',
      'Administrative dashboards',
      'API integrations',
      'Responsive interfaces',
      'E-commerce integrations where appropriate',
    ],
    icon: Globe,
  },
  {
    slug: 'business-automation',
    title: 'Business Automation',
    short: 'Systems that remove repetitive manual work and simplify everyday operations.',
    description:
      'We help organisations reduce repetitive manual work by developing systems that automate processes, connect information and simplify everyday operations.',
    items: [
      'Workflow automation',
      'Data entry automation',
      'Document processing',
      'Reporting systems',
      'System integrations',
      'Operational dashboards',
    ],
    icon: Bot,
  },
  {
    slug: 'saas-solutions',
    title: 'SaaS Solutions',
    short: 'Accessible, maintainable and scalable software platforms, delivered as a service.',
    description:
      'We develop software-as-a-service solutions that provide organisations with accessible, maintainable and scalable software platforms.',
    items: [
      'Subscription-based applications',
      'Multi-user platforms',
      'Business management platforms',
      'Cloud-enabled applications',
      'Software product development',
    ],
    icon: Boxes,
  },
  {
    slug: 'software-architecture-and-consulting',
    title: 'Software Architecture and Consulting',
    short: 'Technical expertise to design, assess and improve your software systems.',
    description:
      'We provide technical expertise to help organisations design, assess and improve their software systems.',
    items: [
      'Software architecture',
      'Database architecture',
      'Backend engineering',
      'Performance optimisation',
      'Technical assessments',
      'Development planning',
      'Legacy system modernisation',
    ],
    icon: Layout,
  },
  {
    slug: 'game-development',
    title: 'Game Development',
    short: 'Specialised interactive software engineering, including advanced Unreal Engine work.',
    description:
      'We also provide specialised game development and interactive software engineering services, including advanced Unreal Engine development.',
    items: [
      'Unreal Engine development',
      'C++ programming',
      'Gameplay systems',
      'Multiplayer architecture',
      'Dedicated server systems',
      'Interactive applications',
    ],
    icon: Gamepad2,
  },
];

export interface Solution {
  sector: string;
  challenges: string;
  opportunities: string[];
  icon: LucideIcon;
}

export const solutions: Solution[] = [
  {
    sector: 'Retail and Inventory-Based Businesses',
    challenges:
      'Stock levels spread across spreadsheets, slow reordering decisions and limited visibility into what is actually selling make it difficult to keep shelves stocked and margins healthy.',
    opportunities: [
      'Centralised inventory tracking',
      'Stock management and reorder alerts',
      'Sales and operational reporting',
      'Point-of-sale and e-commerce integrations',
    ],
    icon: Boxes,
  },
  {
    sector: 'Healthcare and Professional Services',
    challenges:
      'Appointment books, patient or client records and follow-up tasks often live in separate paper or manual systems, creating administrative burden and missed appointments.',
    opportunities: [
      'Appointment administration',
      'Client and patient information management',
      'Workflow automation',
      'Compliance-ready reporting',
    ],
    icon: LifeBuoy,
  },
  {
    sector: 'Education',
    challenges:
      'Schools and training organisations juggle student records, timetables, attendance and communication with parents or sponsors using disconnected tools.',
    opportunities: [
      'Student administration systems',
      'Scheduling and attendance tracking',
      'Academic and operational reporting',
      'Parent and stakeholder information portals',
    ],
    icon: Globe,
  },
  {
    sector: 'Construction and Engineering',
    challenges:
      'Project status, materials, subcontractors and quotations are frequently managed across phone calls, chat threads and spreadsheets, which delays decisions on site and in the office.',
    opportunities: [
      'Project tracking dashboards',
      'Resource and materials management',
      'Quotation and estimating tools',
      'Operational and progress reporting',
    ],
    icon: Layers,
  },
  {
    sector: 'Logistics and Transportation',
    challenges:
      'Fleet movements, deliveries and documentation often run on phone calls and handwritten notes, making it hard to confirm status or resolve disputes quickly.',
    opportunities: [
      'Shipment and delivery tracking',
      'Fleet and driver scheduling',
      'Digital documentation and proof of delivery',
      'Route and utilisation reporting',
    ],
    icon: Bot,
  },
  {
    sector: 'Professional Services',
    challenges:
      'Firms and consultancies spend significant time on client onboarding, document handling, billing and status updates that could be systematised.',
    opportunities: [
      'Client portals and onboarding workflows',
      'Case, matter or engagement tracking',
      'Document and records management',
      'Time, billing and productivity reporting',
    ],
    icon: Layout,
  },
  {
    sector: 'Technology Companies',
    challenges:
      'Growing technology teams need solid engineering foundations — architecture, backend systems and processes — to scale products without accumulating rework.',
    opportunities: [
      'Product and platform engineering',
      'Backend and API development',
      'Architecture and technical assessments',
      'Development planning and modernisation',
    ],
    icon: Bot,
  },
];

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription?: string;
  technologies?: string[];
  status: 'featured' | 'conceptual';
  statusLabel: string;
}

export const projects: PortfolioProject[] = [
  {
    slug: 'asset-management-saas',
    title: 'Asset Management SaaS',
    category: 'SaaS Platform',
    description:
      'A business-oriented asset management solution designed to help organisations organise, monitor and manage their assets through a centralised software platform.',
    longDescription:
      'This platform gives organisations a single place to register assets, record their condition and location, assign responsibility and track activity over time. It is designed to reduce the spreadsheets-and-shoebox approach to asset registers and replace it with reliable, searchable information. Further detail, including demonstrated capabilities and availability, will be published as the product is prepared for release.',
    status: 'featured',
    statusLabel: 'Featured Project',
  },
  {
    slug: 'custom-business-applications',
    title: 'Custom Business Applications',
    category: 'Custom Software',
    description:
      'Purpose-built software applications designed around specific organisational workflows, information requirements and operational challenges.',
    longDescription:
      'This entry represents our custom application work: business management systems, internal administration platforms and workflow applications engineered around the way a specific organisation operates. Individual client engagements are confidential, so this case study is presented as a representative placeholder showing the kind of systems we build rather than a specific client project.',
    status: 'conceptual',
    statusLabel: 'Representative Example',
  },
  {
    slug: 'game-development-projects',
    title: 'Game Development and Interactive Software',
    category: 'Game Development',
    description:
      'Specialised interactive software engineering and game development using modern development technologies.',
    longDescription:
      'This entry represents our interactive software capability, including Unreal Engine development, C++ programming, gameplay systems and multiplayer architecture. Publicly releasable project detail, screenshots and demonstrations will be added here as work is cleared for publication. Until then this page serves as a clearly labelled placeholder.',
    status: 'conceptual',
    statusLabel: 'Placeholder',
  },
];

export const siteContact = {
  phone: '+1 (868) 480-3113',
  phoneHref: 'tel:+18684803113',
  whatsappHref: 'https://wa.me/18684803113',
  email: 'info.enchoatetechnologies@gmail.com',
  emailHref: 'mailto:info.enchoatetechnologies@gmail.com',
  location: 'Trinidad and Tobago',
};

export const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'GitHub', href: '#' },
];
