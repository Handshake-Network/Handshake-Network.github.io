export const site = {
  url: "https://the-handshake-network.github.io",
  name: "Salman Umer",
  title: "Salman Umer | Tech Recruiter & Business Development Specialist",
  description:
    "Salman Umer, Tech Recruiter & Business Development Specialist in Lahore. I connect companies with software engineers who deliver, and offer freelance business development, LinkedIn profile optimization and project and job hunting support.",
  email: "salmanumer.dev@gmail.com",
  phone: "+923010147927",
  phoneDisplay: "+92 301 0147 927",
  linkedin: "https://www.linkedin.com/in/salmanumer",
  company: "Jazzari Software Solutions",
  location: { city: "Lahore", country: "Pakistan", countryCode: "PK" },
  jobTitle: "Tech Recruiter & Business Development Specialist",
} as const;

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
