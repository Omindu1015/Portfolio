export const siteLinks = {
  email: "mailto:ominduviva840@gmail.com",
  emailLabel: "ominduviva840@gmail.com",
  phone: "tel:+94778784516",
  phoneLabel: "+94 77 87 84 516",
  github: "https://github.com/Omindu1015",
  linkedIn: "https://www.linkedin.com/in/omindu-vivandith-56b63b2b5/",
  cv: "/files/omindu-vivandith-cv.pdf",
} as const;

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  period: string;
  status: string;
  image: string;
  imageAlt: string;
  stack: string[];
  summary: string;
  context: string;
  contribution: string;
  result: string;
  detail: Array<{ title: string; body: string }>;
  proprietary?: boolean;
};

export const projects: Project[] = [
  {
    slug: "myslt-dashboard",
    title: "MySLT Dashboard",
    shortTitle: "MySLT Dashboard",
    period: "July 2025 — July 2026",
    status: "Production application",
    image: "/images/myslt-concept.png",
    imageAlt:
      "Conceptual editorial visual of a telecom analytics surface with network nodes and unlabeled charts.",
    stack: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
    summary:
      "Dashboard work for Sri Lanka Telecom focused on service performance, analytics, dynamic updates, and responsive use.",
    context:
      "A production dashboard needed to present key service information and analytics in clear, easy-to-read views.",
    contribution:
      "Developed full-stack dashboard features, supported dynamic data updates, and integrated frontend and backend work through REST APIs.",
    result:
      "Contributed to a production application while improving dashboard responsiveness and the overall user experience.",
    detail: [
      {
        title: "Service information",
        body: "Built dashboard views that made service performance and analytics easier to inspect.",
      },
      {
        title: "Dynamic updates",
        body: "Implemented updates that kept the information displayed by the dashboard current.",
      },
      {
        title: "Delivery practice",
        body: "Tested API responses and debugged application behavior with Postman while collaborating through Agile cycles and Git-based workflows.",
      },
    ],
    proprietary: true,
  },
  {
    slug: "location-intelligence",
    title: "Smart Business Survival & Location Intelligence Platform",
    shortTitle: "Location Intelligence",
    period: "Final-year research",
    status: "Ongoing",
    image: "/images/location-intelligence-concept.png",
    imageAlt:
      "Conceptual cartographic visual of Sri Lanka with contour lines, plotted nodes, and an orange route.",
    stack: ["GIS", "Machine learning", "Geospatial data", "Historical registrations"],
    summary:
      "Ongoing research combining GIS, machine learning, historical registrations, and location-suitability prediction.",
    context:
      "Business location decisions depend on place-specific conditions and on patterns that are difficult to understand from isolated records.",
    contribution:
      "Designing a location-intelligence platform and investigating business survival patterns alongside the factors that influence location suitability.",
    result:
      "The research is exploring historical business registration records and geospatial data as the basis for a predictive approach.",
    detail: [
      {
        title: "Research question",
        body: "How can survival patterns and local conditions support better-informed business location decisions?",
      },
      {
        title: "Evidence base",
        body: "Historical business registrations and geospatial data are being examined together rather than as separate datasets.",
      },
      {
        title: "Current direction",
        body: "The ongoing work is developing a research-based approach to location-suitability prediction with GIS and machine learning.",
      },
    ],
  },
  {
    slug: "medipass",
    title: "MediPass",
    shortTitle: "MediPass",
    period: "October 2024 — April 2025",
    status: "Healthcare management application",
    image: "/images/medipass-concept.png",
    imageAlt:
      "Privacy-safe conceptual visual of a mobile health record and a non-scannable QR access token.",
    stack: ["Spring Boot", "React Native"],
    summary:
      "A mobile application for prescriptions, medication and vaccination records, with QR-controlled doctor access.",
    context:
      "Patients needed one structured place to manage prescriptions, medications, and vaccination records.",
    contribution:
      "Developed mobile interfaces, integrated them with backend services, and implemented QR code-based access control for doctor-patient interactions.",
    result:
      "Created a structured flow for managing healthcare records while keeping doctor access controlled by the patient-facing QR interaction.",
    detail: [
      {
        title: "Record set",
        body: "Combined prescriptions, medication information, and vaccination records within one mobile experience.",
      },
      {
        title: "Controlled access",
        body: "Used QR code-based access control to support secure and controlled doctor-patient interactions.",
      },
      {
        title: "Application flow",
        body: "Connected React Native interfaces to Spring Boot services for structured healthcare data management.",
      },
    ],
  },
  {
    slug: "ticket-booking",
    title: "Ticket Booking Application",
    shortTitle: "Ticket Booking",
    period: "March 2024 — April 2024",
    status: "Full-stack application",
    image: "/images/ticket-booking-concept.png",
    imageAlt:
      "Conceptual workflow diagram for ticket reservations, cancellations, vendor access, history, and database flow.",
    stack: ["Java", "Object-oriented programming", "React", "MySQL"],
    summary:
      "A booking workflow covering reservations, cancellations, vendor access, booking history, and database integration.",
    context:
      "The application needed to support the complete path from ticket reservation through cancellation and history tracking.",
    contribution:
      "Developed the full-stack application with Java, React, and MySQL, including vendor access and database integration.",
    result:
      "Applied object-oriented Java principles to organize the booking workflow into maintainable components.",
    detail: [
      {
        title: "Customer flow",
        body: "Supported ticket reservations, cancellations, and access to booking history.",
      },
      {
        title: "Vendor flow",
        body: "Included vendor access as part of the same booking system.",
      },
      {
        title: "System structure",
        body: "Used MySQL for persistence and object-oriented Java to separate the application into maintainable components.",
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
