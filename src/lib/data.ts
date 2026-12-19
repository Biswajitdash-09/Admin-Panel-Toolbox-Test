export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Editor" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  joined: string;
  lastActive: string;
  orders: number;
}

export interface OrderRecord {
  id: string;
  customer: string;
  email: string;
  product: string;
  amount: number;
  status: "Paid" | "Pending" | "Shipped" | "Refunded";
  date: string;
}

export const revenueSeries = [
  { month: "Jan", revenue: 28400, orders: 184 },
  { month: "Feb", revenue: 31200, orders: 210 },
  { month: "Mar", revenue: 35800, orders: 245 },
  { month: "Apr", revenue: 33900, orders: 229 },
  { month: "May", revenue: 41600, orders: 291 },
  { month: "Jun", revenue: 46200, orders: 328 },
  { month: "Jul", revenue: 44800, orders: 312 },
  { month: "Aug", revenue: 51900, orders: 364 },
  { month: "Sep", revenue: 49400, orders: 342 },
  { month: "Oct", revenue: 56100, orders: 389 },
  { month: "Nov", revenue: 62800, orders: 438 },
  { month: "Dec", revenue: 68400, orders: 472 },
];

export const channelMix = [
  { name: "Direct", value: 42, color: "#4f46e5" },
  { name: "Organic", value: 28, color: "#0ea5e9" },
  { name: "Referral", value: 18, color: "#10b981" },
  { name: "Social", value: 12, color: "#f59e0b" },
];

export const initialUsers: UserRecord[] = [
  {
    id: "USR-1041",
    name: "Elena Rostova",
    email: "elena@acme.io",
    role: "Admin",
    status: "Active",
    joined: "2025-02-14",
    lastActive: "2 mins ago",
    orders: 14,
  },
  {
    id: "USR-1042",
    name: "Marcus Chen",
    email: "marcus.chen@northstar.co",
    role: "Editor",
    status: "Active",
    joined: "2025-03-08",
    lastActive: "18 mins ago",
    orders: 9,
  },
  {
    id: "USR-1043",
    name: "Priya Nair",
    email: "priya.nair@kinetix.dev",
    role: "Viewer",
    status: "Active",
    joined: "2025-05-22",
    lastActive: "1 hour ago",
    orders: 6,
  },
  {
    id: "USR-1044",
    name: "Daniel Okafor",
    email: "d.okafor@harbor.org",
    role: "Editor",
    status: "Invited",
    joined: "2026-12-10",
    lastActive: "Never",
    orders: 0,
  },
  {
    id: "USR-1045",
    name: "Sofia Lindholm",
    email: "sofia@nordiclab.se",
    role: "Viewer",
    status: "Active",
    joined: "2025-09-01",
    lastActive: "3 hours ago",
    orders: 11,
  },
  {
    id: "USR-1046",
    name: "Liam Gallagher",
    email: "liam.g@fieldwork.co",
    role: "Viewer",
    status: "Suspended",
    joined: "2024-11-19",
    lastActive: "14 days ago",
    orders: 3,
  },
  {
    id: "USR-1047",
    name: "Aisha Patel",
    email: "aisha@vertexhq.com",
    role: "Admin",
    status: "Active",
    joined: "2025-01-29",
    lastActive: "5 mins ago",
    orders: 21,
  },
  {
    id: "USR-1048",
    name: "Noah Brooks",
    email: "noah.brooks@solace.app",
    role: "Editor",
    status: "Active",
    joined: "2026-04-12",
    lastActive: "42 mins ago",
    orders: 7,
  },
];

export const initialOrders: OrderRecord[] = [
  {
    id: "ORD-8841",
    customer: "Elena Rostova",
    email: "elena@acme.io",
    product: "Enterprise Annual Plan",
    amount: 2400,
    status: "Paid",
    date: "2026-12-19",
  },
  {
    id: "ORD-8840",
    customer: "Marcus Chen",
    email: "marcus.chen@northstar.co",
    product: "Pro Team (10 seats)",
    amount: 890,
    status: "Shipped",
    date: "2026-12-18",
  },
  {
    id: "ORD-8839",
    customer: "Priya Nair",
    email: "priya.nair@kinetix.dev",
    product: "Analytics Add-on",
    amount: 199,
    status: "Pending",
    date: "2026-12-18",
  },
  {
    id: "ORD-8838",
    customer: "Sofia Lindholm",
    email: "sofia@nordiclab.se",
    product: "Pro Monthly Plan",
    amount: 120,
    status: "Paid",
    date: "2026-12-17",
  },
  {
    id: "ORD-8837",
    customer: "Liam Gallagher",
    email: "liam.g@fieldwork.co",
    product: "Starter Plan",
    amount: 49,
    status: "Refunded",
    date: "2026-12-16",
  },
  {
    id: "ORD-8836",
    customer: "Aisha Patel",
    email: "aisha@vertexhq.com",
    product: "Enterprise Annual Plan",
    amount: 2400,
    status: "Paid",
    date: "2026-12-15",
  },
  {
    id: "ORD-8835",
    customer: "Noah Brooks",
    email: "noah.brooks@solace.app",
    product: "Custom Onboarding",
    amount: 650,
    status: "Shipped",
    date: "2026-12-14",
  },
];

export const recentActivity = [
  { id: "1", title: "New enterprise order #ORD-8841", time: "12 mins ago", type: "order" },
  { id: "2", title: "Daniel Okafor was invited as Editor", time: "1 hour ago", type: "user" },
  { id: "3", title: "Refund processed for #ORD-8837", time: "3 hours ago", type: "refund" },
  { id: "4", title: "Weekly analytics report generated", time: "Yesterday", type: "system" },
];
