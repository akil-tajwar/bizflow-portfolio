export type Project = {
  id: number
  name: string
  image: string
  sourceLink?: string
  liveLink?: string
  description: string
  detailedDescription: string
  functionalities: { title: string; desc: string }[]
}

export const projects: Project[] = [
  {
    id: 1,
    name: 'HRIS',
    image: '/hris-demo.png',
    sourceLink: '/HRIS_Features.pdf',
    liveLink: 'https://hris-frontend-swart.vercel.app/',
    description:
      'A complete HR & attendance management system with an AI assistant built in — covering automated punch processing, leave, payroll, shifts, and assets in one place.',
    detailedDescription:
      'HRIS is a full-featured human resource information system designed to replace scattered spreadsheets and manual processes with a single, streamlined platform. Built with Next.js, TypeScript, and a Node.js/Express + Drizzle ORM backend, it handles everything from automated attendance processing to complex payroll calculations — with an AI assistant on top that lets HR teams just ask questions about their data in plain language.',
    functionalities: [
      {
        title: 'AI HR Assistant',
        desc: 'A built-in AI chatbot that answers natural-language questions like "did John arrive yet?" or "how many punches today for John?" directly from live HR data.',
      },
      {
        title: 'Automated Attendance Processing',
        desc: 'Punch data is automatically validated against shift configurations, with computed statuses (Late, Half Day) and gross vs. net overtime calculated on the fly.',
      },
      {
        title: 'Bulk Attendance Upload',
        desc: 'Excel-based bulk upload workflow with auto-generated templates, spreadsheet parsing, and batch processing of punch records.',
      },
      {
        title: 'Employee Self-Service Attendance',
        desc: 'A dedicated apply page lets employees submit attendance requests, with a two-stage HR/reporting-authority approval flow and re-application controls.',
      },
      {
        title: 'Shift & Roster Management',
        desc: 'Bulk shift allocation by employee or department, configurable shift/week-day rules, and detailed shift reporting.',
      },
      {
        title: 'Leave Management',
        desc: 'Leave application with automatic day-count calculation, approval workflows, and configurable leave policies.',
      },
      {
        title: 'Payroll & Salary Structuring',
        desc: 'Configurable salary components and calculation types, with a full payroll management workflow.',
      },
      {
        title: 'Asset Management',
        desc: 'Tracks company assets issued to employees, with full issue/return transaction history.',
      },
      {
        title: 'Holiday Calendar',
        desc: 'A visual month-by-month calendar view of company holidays, color-coded by holiday type.',
      },
      {
        title: 'Notifications & Notice Board',
        desc: 'Built-in notification system and a company-wide notice board for announcements.',
      },
      {
        title: 'Company Policy Management',
        desc: 'Versioned company policies per year, with only one active policy per company/year at a time.',
      },
      {
        title: 'Individual Attendance Reports',
        desc: 'Per-employee attendance reports with summary cards and one-click Excel export.',
      },
    ],
  },
  {
    id: 2,
    name: 'BizPos',
    image: '/bizpos-demo.png',
    sourceLink: '/BizPos_Features.pdf',
    liveLink: 'https://www.bizpos.cloud/',
    description:
      'A multi-tenant SaaS point-of-sale system for retail businesses — covering sales, purchasing, multi-store inventory, and financial accounts, with offline sales support via PWA.',
    detailedDescription:
      'BizPos is a full-stack, multi-tenant SaaS POS system built for small-to-medium retail businesses. Built with Next.js 14 (App Router), TypeScript, and a Node.js/Hono backend on Drizzle ORM and PostgreSQL, it covers the complete retail workflow — sales invoicing, purchase orders, multi-store inventory with weighted-average costing, and a full cash/bank ledger — with Redis-backed sessions and a PWA offline mode that lets staff keep selling through internet outages.',
    functionalities: [
      {
        title: 'Sales Invoicing & Payments',
        desc: 'Draft-to-confirm invoice workflow with product/customer search, per-line discounts and tax, and support for cash, bank, credit, and split/partial payments.',
      },
      {
        title: 'Automatic Cost & Profit Tracking',
        desc: "Every sale calculates cost of goods sold from the product's live weighted-average cost, giving gross profit per line item and per invoice with no manual entry.",
      },
      {
        title: 'Offline Sales (PWA)',
        desc: 'Detects backend unreachability separately from device connectivity, queues sales in IndexedDB while offline, and auto-syncs and confirms them on reconnect, with a dedicated sync-log screen for retries.',
      },
      {
        title: 'Purchase Orders & Goods Receiving',
        desc: 'Vendor purchase orders with status tracking (draft, sent, partially received, received), linked goods-receipt notes that support partial deliveries against the same order.',
      },
      {
        title: 'Weighted Average Cost (WAC) Inventory Costing',
        desc: "Automatically recalculates each product's average cost on every goods receipt using a weighted-average formula, keeping profit figures accurate as purchase prices change.",
      },
      {
        title: 'Multi-Store Inventory & Transfers',
        desc: 'Per-store stock levels with a full audit trail of every movement (sale, receive, adjustment, transfer, damage, return, opening balance), plus a pending-to-completed inter-store transfer workflow.',
      },
      {
        title: 'Customer & Vendor Ledgers',
        desc: 'Running balance ledgers for customers (credit sales/payments) and vendors (purchases/payments), each with full chronological statement history.',
      },
      {
        title: 'Product Catalog with Variants & UOMs',
        desc: 'Categories, subcategories, and brands, plus product variants (e.g. size/color) and multiple units of measure per product with configurable conversion factors and pricing.',
      },
      {
        title: 'Cash & Bank Account Management',
        desc: 'Multiple cash-drawer and bank accounts with opening balances, a fully automatic transaction ledger (deposits, withdrawals, receipts, payments, transfers), and account-to-account transfers.',
      },
      {
        title: 'Expense Tracking',
        desc: 'Custom expense categories ("heads") with one-click expense entry that automatically deducts from the linked cash or bank account.',
      },
      {
        title: 'Real-Time Business Dashboard',
        desc: 'Role-based dashboard showing today/month sales and gross profit, a 14-day sales trend, category margin breakdown, payment-mode split, top products, outstanding receivables, and combined cash/bank balances.',
      },
      {
        title: 'Multi-Tenant Architecture & RBAC',
        desc: 'Fully isolated data per tenant business, with three-tier role-based access control (super_admin, admin, user), JWT-based auth, and activity logging for login/logout events.',
      },
    ],
  },
  {
    id: 3,
    name: 'Track Bill',
    image: '/trackbill-demo.png',
    sourceLink: '/TrackBill_Features_Overview.pdf',
    liveLink: 'https://track-bill.com/',
    description:
      'An expense, procurement & approval management system — covering bill claims, purchase orders, a configurable multi-stage approval matrix, vendor management, and even land record tracking.',
    detailedDescription:
      "Track Bill replaces scattered spreadsheets, email approvals, and paper vouchers with one connected system for managing everything a business spends money on — from an employee's reimbursement claim to a full purchase order to a land acquisition. Every claim and order moves through a configurable, multi-stage approval workflow, stays fully searchable, and rolls up into live dashboards so finance and management always know exactly where the money is going.",
    functionalities: [
      {
        title: 'Bill & Expense Claims',
        desc: 'Employees submit claims against configured bill types with attached supporting documents, tracked through Draft, Pending, Accepted, and Rejected states with payment type and date recorded on settlement.',
      },
      {
        title: 'Purchase Orders',
        desc: 'Structured purchase orders capturing PO type, buyer, vendor, payment instructions, and total amount, following the same status-tracked workflow as bill claims.',
      },
      {
        title: 'Multi-Stage Approval Matrix',
        desc: 'Configurable, per-bill-type and per-PO-type approval chains with an effective date and any number of ordered approval stages, so routing rules can evolve without disturbing claims already in progress.',
      },
      {
        title: 'Vendor Management',
        desc: 'A central vendor directory with contact details and banking information, reused automatically across every purchase order for consistent, accurate payments.',
      },
      {
        title: 'Bill & PO Type Setup',
        desc: 'Custom bill type and purchase order type categories that drive approval routing and feed directly into dashboard reporting.',
      },
      {
        title: 'Item Catalog',
        desc: 'A shared, centrally maintained list of items used when raising purchase orders, keeping naming consistent across buyers and vendors.',
      },
      {
        title: 'Land Record Management',
        desc: 'A dedicated module for tracking land purchases — donor details, deed number and price, registry expense, and full statutory RS/MR/PS/BS khatian and dag references, plus mutation tracking and document attachments.',
      },
      {
        title: 'Company & User Management',
        desc: 'A shared company profile alongside user accounts with per-user roles controlling access across bills, purchase orders, and approvals.',
      },
      {
        title: 'Dashboard & Reporting',
        desc: 'Live bill and purchase order counts with pending totals, plus month-wise bill payment and approved claim amount charts, filterable by bill type.',
      },
      {
        title: 'Bill Query & Audit Trail',
        desc: 'Detailed lookup for any bill showing its full approval log and current status, with supporting documents one click away for verification.',
      },
    ],
  },
  {
    id: 4,
    name: 'BizTask',
    image: '/biztask-demo.png',
    description:
      'A team task management platform with approvals, per-task chat, a deadline calendar and performance reports — available as a desktop app and a web portal, with a Bangla-friendly interface.',
    detailedDescription:
      'BizTask gives teams one place for all their work, replacing tasks lost in chat threads, missed deadlines and unclear ownership. Managers see the whole team at a glance, tasks move through a manager-approval flow before they count as done, and every task has its own conversation. It runs as a desktop app and a web portal with real-time notifications, and reports can be exported in one click.',
    functionalities: [
      {
        title: 'Team Dashboard',
        desc: 'Open tasks, completed work, on-time delivery, overdue items and performance score for the whole team on a single dashboard, filterable by date, team and project.',
      },
      {
        title: 'Team Workload View',
        desc: 'Open work per person against a 40-hour capacity, color-coded as Light, Balanced, Busy or Overloaded, with drag-and-drop to reassign tasks to someone else.',
      },
      {
        title: 'Deadline Calendar',
        desc: 'All deadlines in one monthly calendar, so today, tomorrow and this week are always clear and nothing gets missed.',
      },
      {
        title: 'Per-Task Chat',
        desc: 'Every task has its own conversation with file sharing, so all discussion stays attached to the work. Chat works in Bangla.',
      },
      {
        title: 'Approval Workflow',
        desc: 'When a member marks a task Done, the manager reviews it and approves or requests changes. The task is only complete once approved.',
      },
      {
        title: 'Repeat Tasks',
        desc: 'Daily, weekly or monthly recurring tasks. When one is closed, the next is created automatically for the same assignees.',
      },
      {
        title: 'Desktop App + Web Portal',
        desc: 'Use it as a desktop app or in the browser, with real-time notifications so no update is missed.',
      },
      {
        title: 'Performance Reports',
        desc: 'Reports by person, team and project, with a performance score, exportable to CSV in one click.',
      },
    ],
  },
]
