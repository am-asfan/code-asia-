export interface LinkItem {
  label: string;
  href: string;
}

export type SocialIcon = "facebook" | "instagram" | "linkedin";

export interface SocialLink {
  icon: SocialIcon;
  /** Accessible name: where the link really goes. */
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface SectionTitle {
  eyebrow: string;
  title: string;
}

export interface ValueItem {
  title: string;
  text: string;
}

export interface WhyUsItem {
  tab: string;
  title: string;
  lead: string;
  body: string;
  image: ImageAsset;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  image: ImageAsset;
}

export interface FormField {
  name: string;
  type: "text" | "email" | "number";
  /** Shown before the value in the WhatsApp message. */
  label: string;
  placeholder: string;
  /** Take the full row instead of half. */
  span?: "full";
}
