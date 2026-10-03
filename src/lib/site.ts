import {
  Blocks,
  Boxes,
  FolderKanban,
  Headset,
  HeartHandshake,
  LifeBuoy,
  Network,
  Plug,
  TrendingUp,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const contact = {
  phone: "+91 72596 70581",
  phoneHref: "tel:+917259670581",
  email: "info@nowlync.com",
  website: "www.nowlync.com",
  location: "Bangalore, India",
};

export interface Pillar {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const pillars: Pillar[] = [
  {
    title: "People",
    description: "Connecting talented experts with the right opportunities.",
    icon: Users,
  },
  {
    title: "Process",
    description: "Implementing best practices to streamline workflows.",
    icon: Workflow,
  },
  {
    title: "Platform",
    description: "Leveraging ServiceNow to power digital transformation.",
    icon: Blocks,
  },
  {
    title: "Performance",
    description: "Driving measurable outcomes and business value.",
    icon: TrendingUp,
  },
];

export interface Service {
  slug: string;
  title: string;
  short: string;
  description: string;
  features: string[];
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: "itsm",
    title: "IT Service Management",
    short: "Enterprise-grade ITSM built on ServiceNow best practice.",
    description:
      "Modernize how your organization delivers and supports IT services with a single system of action for every request, incident and change.",
    features: [
      "Incident, problem & request management",
      "Change & release management",
      "Service catalog & service portal",
      "Knowledge management",
    ],
    icon: LifeBuoy,
  },
  {
    slug: "itom",
    title: "IT Operations Management",
    short: "Full visibility across your infrastructure and services.",
    description:
      "Map every service, discover every asset and turn operational noise into actionable intelligence with a healthy, trusted CMDB at the center.",
    features: [
      "Discovery & service mapping",
      "CMDB strategy & health",
      "Event management & AIOps",
      "Cloud & infrastructure visibility",
    ],
    icon: Network,
  },
  {
    slug: "itbm",
    title: "IT Business Management",
    short: "Align every project and investment with business goals.",
    description:
      "Plan, prioritize and track the work that matters. Bring demand, resources and portfolios together so IT delivers value faster.",
    features: [
      "Project & portfolio management",
      "Demand & resource management",
      "Agile planning & delivery",
      "Roadmaps & executive reporting",
    ],
    icon: FolderKanban,
  },
  {
    slug: "csm",
    title: "Customer Service Management",
    short: "Connect every customer interaction to resolution.",
    description:
      "Give customers and field agents one connected platform — from first contact to case resolution — with service level transparency end to end.",
    features: [
      "Omnichannel engagement",
      "Case & major incident management",
      "Customer portals & self-service",
      "SLA management & analytics",
    ],
    icon: Headset,
  },
  {
    slug: "hrsd",
    title: "HR Service Delivery",
    short: "Employee experiences that feel as good as they perform.",
    description:
      "Streamline HR cases, onboarding and employee requests with a service portal your people actually enjoy using.",
    features: [
      "Employee center portals",
      "HR case & knowledge management",
      "Onboarding & offboarding journeys",
      "Enterprise onboarding & transitions",
    ],
    icon: HeartHandshake,
  },
  {
    slug: "app-engine",
    title: "App Engine & Automation",
    short: "Low-code apps and automation that scale with you.",
    description:
      "Turn manual, spreadsheet-driven processes into governed low-code applications and automated workflows on the NowPlatform.",
    features: [
      "App Engine low-code development",
      "Flow Designer & workflow automation",
      "Robotic process automation",
      "Citizen development governance",
    ],
    icon: Boxes,
  },
  {
    slug: "integration",
    title: "Integration & Platform Services",
    short: "One connected ecosystem across your enterprise tools.",
    description:
      "Connect ServiceNow to the rest of your enterprise — ERP, CRM, monitoring, identity — with robust, reusable integration architecture.",
    features: [
      "IntegrationHub spokes",
      "API strategy & management",
      "Identity & SSO integration",
      "Data migration & archiving",
    ],
    icon: Plug,
  },
  {
    slug: "consulting",
    title: "Consulting & Managed Support",
    short: "A partner across the full ServiceNow lifecycle.",
    description:
      "From first assessment to upgrades and day-to-day administration, our experts keep your platform healthy, adopted and continuously improving.",
    features: [
      "Platform assessments & roadmaps",
      "Implementations & upgrades",
      "Admin & developer staffing",
      "24×7 managed support",
    ],
    icon: Headset,
  },
];

export const capabilities = [
  "ITSM",
  "ITOM",
  "CMDB",
  "Flow Designer",
  "IntegrationHub",
  "App Engine",
  "ITAM",
  "CSM",
  "HRSD",
  "Workspace",
  "Virtual Agent",
  "Performance Analytics",
];

export const whyPoints = [
  "Deep ServiceNow domain expertise across the platform",
  "Best-practice implementations that streamline workflows",
  "Solutions that connect people, processes and technology",
  "Measurable outcomes and lasting business value",
];
