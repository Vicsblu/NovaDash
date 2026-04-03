// ── Chart data generators

export const generateUserGrowth = () => {
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  let base = 4200;
  return months.map((m) => {
    base += Math.floor(Math.random() * 800 + 200);
    return { month: m, users: base, active: Math.floor(base * (0.6 + Math.random() * 0.2)) };
  });
};

export const generateRevenueData = () => {
  const days = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
  return days.map((d) => ({
    day: d,
    revenue: Math.floor(Math.random() * 8000 + 4000),
    target: Math.floor(Math.random() * 2000 + 6000),
  }));
};

export const segmentData = [
  { name: "Enterprise", value: 34, color: "#6366f1" },
  { name: "Pro",        value: 41, color: "#8b5cf6" },
  { name: "Starter",   value: 18, color: "#a78bfa" },
  { name: "Free",      value: 7,  color: "#c4b5fd" },
];

// ── Users

const NAMES = [
  "Aria Chen","Marcus Webb","Zoe Alvarez","Kai Nakamura","Sofia Reyes",
  "Ethan Brooks","Nadia Okoye","James Harlow","Priya Sharma","Leo Fontaine",
  "Maya Johansson","Carlos Vega","Amara Diallo","Ryan Patel","Luna Torres",
  "Noah Bergmann","Isla MacLeod","Finn O'Brien","Cleo Zhang","Jaden Williams",
  "Sasha Ivanova","Omar Hassan","Bianca Russo","Theo Müller","Lena Kovač",
  "David Kim","Fatima Al-Rashid","Sam Nguyen","Elena Popova","André Dubois",
];

const PLANS    = ["Enterprise","Pro","Starter","Free"];
const STATUSES = ["Active","Inactive","Churned","Trial"];

export const USERS_DATA = NAMES.map((name, i) => ({
  id:       `USR-${String(i + 1).padStart(4, "0")}`,
  name,
  email:    `${name.toLowerCase().replace(" ", ".")}@example.com`,
  plan:     PLANS[Math.floor(Math.random() * PLANS.length)],
  status:   STATUSES[Math.floor(Math.random() * STATUSES.length)],
  revenue:  `$${(Math.random() * 2000 + 50).toFixed(2)}`,
  joined:   new Date(Date.now() - Math.random() * 1e10).toLocaleDateString("en-US", {
              year: "numeric", month: "short", day: "numeric",
            }),
  sessions: Math.floor(Math.random() * 500 + 10),
}));

// ── Notifications

export const notifications = [
  { id: 1, type: "success", title: "New Enterprise signup",   desc: "Acme Corp just upgraded to Enterprise",       time: "2m ago"  },
  { id: 2, type: "warning", title: "Churn alert",             desc: "3 Pro users cancelled in the last hour",      time: "15m ago" },
  { id: 3, type: "info",    title: "Weekly report ready",     desc: "Your weekly analytics digest is available",   time: "1h ago"  },
  { id: 4, type: "success", title: "Revenue milestone",       desc: "You've hit $50k MRR — congratulations!",      time: "3h ago"  },
  { id: 5, type: "error",   title: "API rate limit hit",      desc: "Segment integration hitting limits",          time: "5h ago"  },
];

// ── Activity feed

export const activityFeed = [
  { id: 1, user: "Aria Chen",     action: "upgraded to Enterprise",         time: "Just now" },
  { id: 2, user: "Marcus Webb",   action: "exported analytics report",      time: "3m ago"   },
  { id: 3, user: "Zoe Alvarez",   action: "invited 5 team members",         time: "11m ago"  },
  { id: 4, user: "Kai Nakamura",  action: "connected Slack integration",    time: "28m ago"  },
  { id: 5, user: "Sofia Reyes",   action: "submitted a support ticket",     time: "1h ago"   },
  { id: 6, user: "Ethan Brooks",  action: "downgraded to Pro",              time: "2h ago"   },
  { id: 7, user: "Nadia Okoye",   action: "reset API keys",                 time: "3h ago"   },
  { id: 8, user: "James Harlow",  action: "reached 1,000 events milestone", time: "5h ago"   },
];
