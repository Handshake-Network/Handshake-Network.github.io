export const site = {
  url: "https://handshake-network.github.io",
  name: "Salman Umer",
  brand: "Handshake Network",
  title: "Handshake Network | Salman Umer, Tech Recruiter",
  description:
    "Salman Umer, Tech Recruiter & Business Development Specialist in Lahore. I connect companies with software engineers who deliver, and offer freelance business development, profile optimization, and lead generation and sourcing.",
  email: "salmanumer.dev@gmail.com",
  phone: "+923010147927",
  phoneDisplay: "+92 301 0147 927",
  // Opens a Google Calendar invite to Salman. Replace with the Google Calendar booking page link once it exists.
  bookingUrl:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=Appointment%20with%20Salman%20Umer%20%7C%20Handshake%20Network&details=What%20would%20you%20like%20to%20discuss%3F&add=salmanumer.dev%40gmail.com",
  linkedin: "https://www.linkedin.com/in/salmanumer",
  company: "Jazzari Software Solutions",
  location: { city: "Lahore", country: "Pakistan", countryCode: "PK" },
  jobTitle: "Tech Recruiter & Business Development Specialist",
} as const;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
