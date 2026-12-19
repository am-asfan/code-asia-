import { footer } from "@/data/site";
import type { FormField, ImageAsset, SectionTitle, Testimonial, ValueItem, WhyUsItem } from "@/types/content";

/** Home page content, copied verbatim from the original index.html. */

const img = (file: string, width: number, height: number, alt: string): ImageAsset => ({
  src: `/assets/img/${file}`,
  width,
  height,
  alt,
});

export const hero = {
  titleLead: "Welcome to",
  titleAccent: "Software Company CODE ASIA",
  text: '"To deliver innovative and reliable software solutions that empower businesses to thrive in a digital world."',
  primary: { label: "Our Software", href: "#menu" },
  secondary: { label: "Appoiment", href: "#book-a-table" },
  videoUrl: "https://www.youtube.com/",
  image: img("hero.jpg", 4579, 3053, "Team meeting around a table in a bright office"),
};

export const about = {
  eyebrow: "About",
  title: "We turn ideas into impactful digital solutions.",
  paragraphs: [
    "At CODEASIA, we turn ideas into impactful digital solutions. As a full-service web and mobile app development company, we combine creativity, technology, and expertise to build innovative, user-friendly products.",
    "From launching new ideas to transforming business operations, we work closely with you to deliver tailored solutions with quality, efficiency, and on-time delivery.",
  ],
  tagline: "Your vision. Our technology. Limitless possibilities.",

  image: img("word.jpg", 3200, 2133, "Two colleagues discussing work in front of computer screens"),
  background: img("pabout.jpg", 6720, 4480, "Developers working together in an open office"),
};

/**
 * "Projects" section. The original page had no project content; its footer links every service to #projects,
 * so the five existing service names are shown, each with one of the original (previously unused) photos.
 */
const projectImages: ImageAsset[] = [
  img("pexels-artempodrez-8518660.jpg", 4008, 6012, "Colleagues working together around a table with a laptop"),
  img("pexels-divinetechygirl-1181673.jpg", 4016, 6016, "Source code and a laptop on a developer's desk"),
  img("pexels-fauxels-3184632.jpg", 6000, 4000, "Team meeting around a wooden table with laptops"),
  img("pexels-henri-mathieu-8355761.jpg", 5260, 3507, "Colleagues reviewing documents together"),
  img("pexels-thirdman-7652039.jpg", 3866, 5799, "Overhead view of a team working at a desk with laptops"),
];

export const projects: SectionTitle & { items: { title: string; image: ImageAsset }[] } = {
  eyebrow: "Projects",
  title: footer.services.title,
  items: footer.services.items.map(({ label }, i) => ({ title: label, image: projectImages[i] })),
};

export const values: SectionTitle & { items: ValueItem[]; image: ImageAsset } = {
  eyebrow: "Our Values",
  title: "Our Values of Company",
  items: [
    {
      title: "Vision.",
      text: '"Empowering progress through innovation, collaboration, and lasting partnerships."',
    },
    {
      title: "Mission.",
      text: '"To deliver innovative and reliable software solutions that empower businesses to thrive in a digital world."',
    },
    {
      title: "Our Goals.",
      text: '"At CODEASIA, our goal is to achieve a 100% client satisfaction rate by the end of the next fiscal year."',
    },
  ],
  image: img("asds.jpg", 4288, 2848, "Source code on a laptop screen"),
};

export const whyUs: SectionTitle & { items: WhyUsItem[] } = {
  eyebrow: "Why Us",
  title: "Why Choose Our Software Company",
  items: [
    {
      tab: "Experience Developers",
      title: "Experienced Developers",
      lead: "Our team consists of highly qualified developers with years of experience across a wide range of industries and technologies. From web and mobile apps to enterprise software, they’ve worked on diverse projects that demand both technical precision and creative problem-solving. This wealth of experience enables us to quickly understand client requirements and design tailored solutions that truly work.",
      body: "Beyond technical skills, our developers follow best practices in coding, testing, and project management. They stay updated with the latest trends and tools in the software world to ensure that every project meets modern standards. With a strong focus on quality, performance, and security, we turn ideas into stable, high-performing applications that scale with your business.",
      image: img("testimonials/aaaaaa.png", 2500, 2500, "Illustration of a developer working on a laptop"),
    },
    {
      tab: "Dedicated 24\\7 Support",
      title: "Dedicated 24/7 Support",
      lead: "We understand that technical issues can arise at any time, and business doesn’t stop after office hours. That’s why our dedicated support team is available 24/7 to respond to your queries and resolve any problems without delay. Whether it's a quick fix or a complex issue, we're always just a message or call away.",
      body: "Our support doesn’t end after the project is delivered. We believe in long-term partnerships and ongoing assistance to keep your systems running smoothly. You can rely on us for proactive monitoring, regular updates, and quick troubleshooting — day or night.",
      image: img("testimonials/aaa.png", 374, 375, "Customer Service Support Center badge"),
    },
    {
      tab: "30-Day Money-back Guarantee",
      title: "30-Day Money-back Guarantee",
      lead: "We’re confident in the quality of our services, which is why we offer a 30-day money-back guarantee for select products and services. If you're not satisfied with the final result within the first month, we’ll offer a full refund—no questions asked.",
      body: "This policy reflects our commitment to transparency and client satisfaction. We want you to feel secure in your investment and confident in choosing us as your technology partner.",
      image: img("testimonials/aa.png", 254, 239, "30 days free trial badge"),
    },
    {
      tab: "Agile and Fast Working Style",
      title: "Agile and Fast Working Style",
      lead: "We follow the agile methodology to deliver work in short, efficient development cycles that allow for constant feedback and quick adaptation. This approach ensures that projects stay on track and that changes can be incorporated without major disruptions.",
      body: "By breaking projects into manageable phases, we maintain high productivity while ensuring flexibility. Our agile process allows us to deliver faster results without compromising quality — giving you more control and better outcomes, every step of the way.",
      image: img("testimonials/aaaaaaa.png", 649, 446, "Illustration of an agile cycle with gears, a stopwatch and a target"),
    },
    {
      tab: "High Level of Usability",
      title: "High Level of Usability",
      lead: "We design every product with the end-user in mind. Whether it's a customer-facing website or an internal business tool, we focus on intuitive interfaces, seamless navigation, and clear functionality that makes using your software effortless.",
      body: "Our usability-first approach increases user adoption and satisfaction. We believe that great software isn’t just about powerful features—it’s about making technology accessible and enjoyable for everyone who uses it.",
      image: img("testimonials/a.png", 967, 964, "Illustration of a person using a mobile app"),
    },
    {
      tab: "High Quality Service",
      title: "High Quality Service",
      lead: "From the initial consultation to final deployment and beyond, we’re committed to providing a premium experience. Every project is treated with the highest level of professionalism, attention to detail, and technical care.",
      body: "Quality is not an option—it’s our standard. We perform rigorous testing, adhere to industry best practices, and maintain constant communication to ensure that our solutions not only meet expectations but often exceed them.",
      image: img("testimonials/aaaa.png", 445, 440, "Illustration of a quality award ribbon and checklist"),
    },
  ],
};

export const appointment = {
  eyebrow: "Appoiment",
  title: "Book a Appoiment",
  action: "/forms/book-a-table.php",
  fields: [
    { name: "name", type: "text", placeholder: "Your Name" },
    { name: "email", type: "email", placeholder: "Your Email" },
    { name: "phone", type: "text", placeholder: "Your Phone" },
    { name: "date", type: "text", placeholder: "Date" },
    { name: "time", type: "text", placeholder: "Time" },
    { name: "people", type: "number", placeholder: "# of people" },
  ] satisfies FormField[],
  submit: "Book a Appoiment",
  success:
    "Your booking request was sent. We will call back or send an Email to confirm your reservation. Thank you!",
};

export const testimonials: SectionTitle & { items: Testimonial[] } = {
  eyebrow: "Reviews from our clients",
  title: "What they're saying about us",
  items: [
    {
      quote:
        "The team at Code Asia delivered exactly what we needed – a seamless, scalable solution that improved our business workflow significantly. Their dedication, communication, and technical expertise are of the highest standard. I highly recommend them to anyone looking for reliable IT partners.",
      name: "Mrs.Krishani Dissanayake",
      role: "MSc(R), BBA (UK) Director& Kingshire (Pvt)Ltd - UK",
      image: img("testimonials/12.jpg", 800, 800, "Mrs.Krishani Dissanayake"),
    },
    {
      quote:
        "Code Asia is a forward-thinking software solutions company that truly understands the evolving needs of modern businesses and academic institutions. Their ability to translate complex ideas into efficient systems is commendable. It’s always a pleasure to work with such a professional and passionate team.",
      name: "Mr.Denuwan Munasinghe",
      role: "PHD MSc(R), BBA (UK) Business Advisor|Lecturer|Academic Administrator|Program Coordinator&(Undergraduate Programs)",
      image: img("testimonials/1.jpg", 800, 800, "Mr.Denuwan Munasinghe"),
    },
    {
      quote:
        "Working with Code Asia was a wonderful experience. They took the time to understand my business goals and turned them into a well-designed, user-friendly digital product. Their service was prompt, professional, and trustworthy throughout.",
      name: "Miss.Sonia Petra",
      role: "Business Owner - Thailand",
      image: img("testimonials/123.jpeg", 470, 468, "Miss.Sonia Petra"),
    },
    {
      quote:
        "Code Asia provided us with a highly efficient and modern software solution. Their team is responsive, technically skilled, and easy to work with. The final outcome exceeded our expectations, and we look forward to continuing our collaboration with them.",
      name: "Mr.Wageesha Amarajith",
      role: "MSc(R), BBA (UK) Student Recruitment Executive - Campus One",
      image: img("testimonials/1234.jpg", 800, 800, "Mr.Wageesha Amarajith"),
    },
    {
      quote:
        "I greatly appreciate the excellent service provided by Code Asia. Their software solution helped streamline our travel operations and improve client satisfaction. The team was respectful, efficient, and delivered the project on time. I wholeheartedly recommend them.",
      name: "Rev. Kadigamuwe Dammadassi Thero",
      role: "Managing Director – Happy Air Travels",
      image: img("testimonials/12345.jpeg", 585, 587, "Rev. Kadigamuwe Dammadassi Thero"),
    },
  ],
};

export const contact = {
  eyebrow: "Contact",
  title: "Contact Us",
  location: { label: "Location:", text: "Negombo Road, Kurunegala." },
  hours: { label: "Open Hours:", lines: ["Monday-Saturday:", "11:00 AM - 2300 PM"] },
  emailLabel: "Email:",
  phoneLabel: "Call:",
  mapSrc:
    "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d12097.433213460943!2d-74.0062269!3d40.7101282!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0xb89d1fe6bc499443!2sDowntown+Conference+Center!5e0!3m2!1smk!2sbg!4v1539943755621",
  action: "/forms/contact.php",
  fields: [
    { name: "name", type: "text", placeholder: "Your Name" },
    { name: "email", type: "email", placeholder: "Your Email" },
    { name: "subject", type: "text", placeholder: "Subject", span: "full" },
  ] satisfies FormField[],
  submit: "Send Message",
  success: "Your message has been sent. Thank you!",
};
