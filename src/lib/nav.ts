export type NavLink = {
  title: string;
  href: string;
};

export type NavGroup = {
  title: string;
  links: NavLink[];
};

export const navGroups: NavGroup[] = [
  {
    title: "About",
    links: [
      { title: "Our Approach", href: "/ourapproach" },
      { title: "Meet Kelsey", href: "/meet-kelsey" },
    ],
  },
  {
    title: "Services",
    links: [
      { title: "Psychotherapy", href: "/psychotherapy" },
      {
        title: "Sport Psychology & Mental Performance Coaching",
        href: "/sport-performance-psychology",
      },
      { title: "CMPC Mentorship", href: "/cmpc-mentorship" },
      { title: "Consulting", href: "/consulting" },
    ],
  },
  {
    title: "FAQs",
    links: [
      { title: "Psychotherapy FAQs", href: "/psychotherapy-faqs" },
      {
        title: "Sport Psychology & Mental Performance Coaching FAQs",
        href: "/spmpc-faqs",
      },
    ],
  },
  {
    title: "Partners & Resources",
    links: [
      { title: "Partners", href: "/partners" },
      { title: "Resources", href: "/resources" },
    ],
  },
];

export const contactLink: NavLink = { title: "Contact", href: "/contact" };