export const CLIENT_LOGOS = [
  {
    id: "etihad",
    name: "Etihad Airways",
    src: "/assets/clients/etihad-logo.svg",
    width: 134,
    height: 38,
    fit: "contain" as const,
    opacityClass: "opacity-60",
  },
  {
    id: "arada",
    name: "Arada",
    src: "/assets/clients/client-logo-2.png",
    width: 152,
    height: 34,
    fit: "fill" as const,
    opacityClass: "opacity-50",
  },
  {
    id: "client-3",
    name: "Partner Brand 3",
    src: "/assets/clients/client-logo-3.png",
    width: 137,
    height: 45,
    fit: "contain" as const,
    opacityClass: "opacity-55",
  },
  {
    id: "abu-dhabi-airports",
    name: "Abu Dhabi Airports",
    src: "/assets/clients/client-logo-4.png",
    width: 74,
    height: 74,
    fit: "contain" as const,
    opacityClass: "opacity-50",
  },
  {
    id: "client-5",
    name: "Partner Brand 5",
    src: "/assets/clients/client-logo-5.png",
    width: 140,
    height: 40,
    fit: "contain" as const,
    opacityClass: "opacity-45",
  },
  {
    id: "client-6",
    name: "Partner Brand 6",
    src: "/assets/clients/client-logo-6.png",
    width: 106,
    height: 69,
    fit: "contain" as const,
    opacityClass: "opacity-65",
  },
  {
    id: "client-7",
    name: "Partner Brand 7",
    src: "/assets/clients/client-logo-7.png",
    width: 141,
    height: 51,
    fit: "contain" as const,
    opacityClass: "opacity-50",
  },
] as const;

export const TESTIMONIAL_ITEMS = [
  {
    key: "praveen" as const,
    avatar: "/assets/testimonials/praveen-kumar.png",
    initials: "PK",
  },
  {
    key: "cheriyan" as const,
    avatar: null,
    initials: "CM",
  },
  {
    key: "anil" as const,
    avatar: null,
    initials: "AD",
  },
] as const;

export const TESTIMONIAL_KEYS = ["praveen", "cheriyan", "anil"] as const;

export const SERVICE_ITEMS = [
  {
    key: "digital",
    image: "/assets/services/service-01-digital.png",
  },
  {
    key: "visuals",
    image: "/assets/services/service-02-visuals.png",
  },
  {
    key: "delivery",
    image: "/assets/services/service-03-delivery.png",
  },
] as const;

export const EXPERIENCE_ITEMS = [
  {
    key: "techcarrot",
    logo: "/assets/about/techcarrot-logo.png",
    logoWidth: 58,
    logoHeight: 14,
  },
  {
    key: "ults",
    logo: "/assets/about/ults-text.svg",
    logoWidth: 52,
    logoHeight: 28,
  },
  {
    key: "progbiz",
    logo: "/assets/about/progbiz-logo.png",
    logoWidth: 64,
    logoHeight: 16,
  },
] as const;

export const ABOUT_PILLAR_KEYS = ["clarity", "detail", "collab"] as const;

export const TOOL_ITEMS = [
  { name: "Figma", src: "/assets/tools/figma.svg", bg: undefined },
  { name: "Adobe Illustrator", src: "/assets/tools/adobe-ai.svg", bg: undefined },
  { name: "Adobe Photoshop", src: "/assets/tools/adobe-ps.svg", bg: undefined },
  { name: "Adobe XD", src: "/assets/tools/adobe-xd.svg", bg: undefined },
  { name: "Adobe After Effects", src: "/assets/tools/adobe-ae.svg", bg: undefined },
  { name: "Adobe InDesign", src: "/assets/tools/adobe-id.svg", bg: undefined },
  { name: "ChatGPT", src: "/assets/tools/chatgpt.svg", bg: undefined },
  { name: "Claude", src: "/assets/tools/claude-icon.png", bg: "#D77655" },
  { name: "Adobe Express", src: "/assets/tools/adobe-express-icon.png", bg: "#EB1000" },
  { name: "Notion", src: "/assets/tools/notion.svg", bg: undefined },
  { name: "AI Design Tool", src: "/assets/tools/tool-purple-icon.png", bg: "#6109CD" },
  { name: "Framer", src: "/assets/tools/framer.svg", bg: undefined },
] as const;
