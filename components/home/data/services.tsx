
export const expertiseAreas = [
  {
    id: 1,
    title: 'ERPNext – Complete ERP Solution',
    image: '/demo_dashboard.png',
    description:
      "Leverage the full power of ERPNext, the world's most powerful open-source ERP system, to manage every aspect of your business.",
    detailedDescription:
      "ERPNext is a comprehensive, open-source ERP platform that covers every business function — from accounting and HR to manufacturing and CRM. At BizFlow, we specialize in tailoring ERPNext to fit your exact workflows, ensuring a smooth transition and maximum ROI. Whether you're a growing SME or a large enterprise, our certified team handles everything from initial setup to full-scale customization.",
    features: [
      'Accounting & Financial Reporting',
      'Inventory & Warehouse Management',
    ],
    detailedFeatures: [
      {
        title: 'Accounting & Financial Reporting',
        desc: 'Real-time P&L, balance sheets, cash flow statements, and automated tax compliance.',
      },
      {
        title: 'Inventory & Warehouse Management',
        desc: 'Multi-warehouse tracking, batch/serial number management, and automated reorder points.',
      },
      {
        title: 'HR & Payroll',
        desc: 'Employee lifecycle management, attendance tracking, and automated payroll processing.',
      },
      {
        title: 'CRM & Sales',
        desc: 'Lead tracking, sales pipeline management, and customer communication history.',
      },
      {
        title: 'Purchase & Procurement',
        desc: 'Vendor management, purchase orders, and supplier performance analytics.',
      },
      {
        title: 'Manufacturing',
        desc: 'Bill of materials, work orders, production planning, and quality control.',
      },
    ],
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Tableau – Business Intelligence',
    image: '/monitors.png',
    description:
      "Transform your raw data into actionable insights with Tableau's powerful analytics, interactive dashboards and visual reports.",
    detailedDescription:
      'Our Tableau implementation service turns your raw business data into stunning, interactive dashboards that drive smarter decisions. We connect Tableau to your existing data sources — ERPNext, SQL databases, Excel, or cloud platforms — and build custom visualizations tailored to your KPIs. From executive-level overviews to granular operational reports, we make data accessible to everyone in your organization.',
    features: [
      'Sales & Revenue Dashboards',
      'Inventory & Operational Analytics',
    ],
    detailedFeatures: [
      {
        title: 'Sales & Revenue Dashboards',
        desc: 'Real-time sales performance tracking, revenue trends, and target vs. actual comparisons.',
      },
      {
        title: 'Inventory & Operational Analytics',
        desc: 'Stock movement visualization, turnover rates, and supply chain bottleneck identification.',
      },
      {
        title: 'Executive KPI Scorecards',
        desc: 'High-level business health metrics with drill-down capabilities for detailed analysis.',
      },
      {
        title: 'Customer Analytics',
        desc: 'Customer segmentation, purchase behavior analysis, and churn prediction dashboards.',
      },
      {
        title: 'Financial Analytics',
        desc: 'Budget vs. actuals, profitability by product/region, and cash flow forecasting.',
      },
      {
        title: 'Automated Reporting',
        desc: 'Scheduled report delivery via email with auto-refresh dashboards for live data.',
      },
    ],
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'AI Agent Development',
    image: '/ai_automation.png',
    description:
      'Smart assistants and automation tools that transform how you handle business processes.',
    detailedDescription:
      'We build intelligent AI agents and automation systems that work around the clock to streamline your operations. From customer-facing chatbots that resolve queries instantly to backend automation that eliminates repetitive tasks, our AI solutions integrate seamlessly with your existing tools — including ERPNext and Tableau. Built on the latest LLM technologies, our agents learn and improve over time.',
    features: ['Intelligent Support Bots', 'Automated Business Workflows'],
    detailedFeatures: [
      {
        title: 'Intelligent Support Bots',
        desc: 'AI-powered chatbots for customer support, HR queries, and internal helpdesks — available 24/7.',
      },
      {
        title: 'Automated Business Workflows',
        desc: 'End-to-end workflow automation that triggers actions across your ERP, email, and CRM systems.',
      },
      {
        title: 'Document Processing',
        desc: 'Intelligent extraction and processing of invoices, contracts, and forms using OCR and NLP.',
      },
      {
        title: 'Predictive Analytics',
        desc: 'AI models that forecast demand, flag anomalies, and recommend actions based on your data.',
      },
      {
        title: 'ERPNext AI Integration',
        desc: 'AI agents directly integrated into ERPNext for smart data entry, approvals, and alerts.',
      },
      {
        title: 'Custom LLM Solutions',
        desc: 'Fine-tuned language models trained on your business data for highly relevant outputs.',
      },
    ],
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M2 12h3M19 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Custom App Development',
    image: '/demo_dashboard_2.png',
    description:
      'Tailor-made applications combining ERPNext capabilities with advanced Business Intelligence features.',
    detailedDescription:
      "When off-the-shelf software doesn't cut it, we build exactly what your business needs. Our custom app development team creates web and mobile applications that integrate deeply with ERPNext and your BI stack. Whether it's a customer portal, a field operations app, or an internal tool — we design and develop with scalability, performance, and user experience as top priorities.",
    features: ['Mobile & Web Applications', 'API Integration & Automation'],
    detailedFeatures: [
      {
        title: 'Mobile & Web Applications',
        desc: 'Cross-platform apps built with modern frameworks, optimized for speed and usability.',
      },
      {
        title: 'API Integration & Automation',
        desc: 'Seamless connections between ERPNext, third-party services, payment gateways, and more.',
      },
      {
        title: 'Customer & Vendor Portals',
        desc: 'Self-service portals where customers and vendors can track orders, invoices, and communications.',
      },
      {
        title: 'ERPNext Custom Modules',
        desc: 'Bespoke ERPNext doctypes and workflows tailored precisely to your business processes.',
      },
      {
        title: 'Progressive Web Apps',
        desc: 'Fast, offline-capable PWAs that work seamlessly on any device without app store installs.',
      },
      {
        title: 'System Migrations',
        desc: 'Safe, zero-downtime migrations from legacy systems to modern ERPNext-based architecture.',
      },
    ],
    icon: (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
]

export type ExpertiseArea = (typeof expertiseAreas)[0]
