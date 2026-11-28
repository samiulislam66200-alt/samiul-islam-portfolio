import type { ContactData } from "./types";

/**
 * Centralized Contact section configuration.
 */
export const contactData: ContactData = {
  eyebrow: "Contact",
  title: "Get in touch.",
  description:
    "Feel free to reach out via email using the details below or the message form.",
  email: "samiulislam66200@gmail.com",
  location: "Bangladesh",
  responseNote: "",
  channels: [
    {
      id: "email",
      label: "Email",
      value: "samiulislam66200@gmail.com",
      href: "mailto:samiulislam66200@gmail.com",
      icon: "mail",
      copyable: true,
    },
  ],
};
