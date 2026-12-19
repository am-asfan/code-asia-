import type { LinkItem, SocialLink } from "@/types/content";

/**
 * Business details, copied verbatim from the original index.html.
 * Spelling (e.g. "Appoiment") is intentionally unchanged.
 */
export const site = {
  name: "CODE ASIA",
  phones: ["+94 711 868 818", "+94 705 232 555"],
  email: "codeasia.info@gmail.com",
  logo: "/assets/img/Blue-Logo.png",
  topbar: { hours: "Mon-Sat: 08:00 AM - 06:00 PM", status: "Open" },
} as const;

export const mainNav: LinkItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#aboutt" },
  { label: "Contact", href: "#contact" },
];

export const appointmentLink: LinkItem = { label: "Appoiment", href: "#book-a-table" };

const linkedIn = "https://www.linkedin.com/in/code-asia";
const facebook = "https://www.facebook.com/share/1AdZbrMy1b/?mibextid=wwXIfr";
const instagram = "https://www.instagram.com/code_asia?igsh=c2E0OTd5cHhjaWg0";

/** Icon/destination pairs match the original footer, including the Twitter and Skype icons. */
export const socialLinks: SocialLink[] = [
  { icon: "twitter", label: "LinkedIn", href: linkedIn },
  { icon: "facebook", label: "Facebook", href: facebook },
  { icon: "instagram", label: "Instagram", href: instagram },
  { icon: "skype", label: "Facebook", href: facebook },
  { icon: "linkedin", label: "LinkedIn", href: linkedIn },
];

export const footer = {
  title: "Software Company",
  address: ["Negombo Road", "Kurunegala, Sri Lanka"],
  links: {
    title: "Useful Links",
    items: [
      { label: "Home", href: "#" },
      { label: "About us", href: "#about" },
      { label: "Projects", href: "#projects" },
      { label: "Why Us", href: "#specials" },
      { label: "Privacy policy", href: "#" },
    ] satisfies LinkItem[],
  },
  services: {
    title: "Our Services",
    items: [
      { label: "Web Design", href: "#projects" },
      { label: "Web Development", href: "#projects" },
      { label: "Product Management", href: "#projects" },
      { label: "Marketing", href: "#projects" },
      { label: "Graphic Design", href: "#projects" },
    ] satisfies LinkItem[],
  },
  newsletter: {
    title: "Our Newsletter",
    text: "Stay updated with the latest tech insights, product updates, and special offers. Subscribe to our newsletter and never miss a beat from Code Asia!",
    button: "Subscribe",
  },
  credit: { prefix: "Designed by", label: "CODE ASIA", href: "https://bootstrapmade.com/" },
};
