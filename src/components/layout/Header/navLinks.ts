export interface NavLinkItem {
  path: string;
  label: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { path: '/', label: 'Home' },
  { path: '/explore-cars', label: 'Explore Cars' },
  { path: '/how-it-works', label: 'How It Works' },
  { path: '/about', label: 'About Us' },
  { path: '/faqs', label: 'FAQs' },
  { path: '/contact', label: 'Contact' },
];

