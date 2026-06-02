export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "React Summit US 2025",
    slug: "react-summit-us-2025",
    location: "San Francisco, CA, USA",
    date: "2025-11-07",
    time: "09:00 AM",
  },
  {
    image: "/images/event2.png",
    title: "Next.js Conf 2025",
    slug: "nextjs-conf-2025",
    location: "New York, NY, USA",
    date: "2025-11-15",
    time: "10:00 AM",
  },
  {
    image: "/images/event3.png",
    title: "Web Performance Summit",
    slug: "web-perf-summit-2025",
    location: "London, UK",
    date: "2025-12-01",
    time: "09:30 AM",
  },
  {
    image: "/images/event4.png",
    title: "TypeScript Deep Dive",
    slug: "ts-deep-dive-2025",
    location: "Berlin, Germany",
    date: "2025-12-10",
    time: "11:00 AM",
  },
  {
    image: "/images/event5.png",
    title: "Modern UI/UX Trends",
    slug: "ui-ux-trends-2025",
    location: "Tokyo, Japan",
    date: "2026-01-05",
    time: "02:00 PM",
  },
  {
    image: "/images/event6.png",
    title: "Fullstack Global 2026",
    slug: "fullstack-global-2026",
    location: "Remote",
    date: "2026-01-20",
    time: "08:00 AM",
  },
];