export type Screenshot = {
  file: string;
  width: number;
  height: number;
  caption: string;
  alt: string;
};

export type Project = {
  slug: string;
  name: string;
  subtitle: string;
  category: string;
  period: string;
  role: string;
  repository?: string;
  demo?: string;
  logo?: string;
  summary: string;
  overview: string;
  technologies: string[];
  highlights: string[];
  features: string[];
  flows: string[][];
  architecture: string;
  contribution: string;
  challenge?: { problem: string; solution: string };
  screenshots: Screenshot[];
};

export const projects: Project[] = [
  {
    slug: "quorumlock",
    name: "QuorumLock",
    subtitle: "Concurrent Reservation & Inventory Quota Engine",
    category: "Backend & Web",
    period: "December 2026",
    role: "Individual Developer",
    repository: "https://github.com/Doga4635/QuorumLock",
    logo: "QuorumLock",
    summary:
      "A reservation engine that tracks limited event capacity as bookings are created, confirmed, cancelled or allowed to expire.",
    overview:
      "When several people try to reserve the last few places at an event, each request depends on the same remaining quota. QuorumLock links reservation changes to inventory updates and records the decisions in an audit log.",
    technologies: [
      "C#",
      ".NET 10",
      "ASP.NET Core",
      "EF Core",
      "SQL Server",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Docker",
      "Nginx",
    ],
    highlights: [".NET 10", "SQL Server", "React", "Docker"],
    features: [
      "Event pools track available quota and sales cutoffs.",
      "Expired or cancelled reservations return their quota to the pool.",
      "JWT authentication and role policies distinguish viewers, operators and administrators.",
      "Background workers process expirations and retry webhook deliveries.",
    ],
    flows: [
      [
        "React",
        "Nginx",
        "ASP.NET Core API",
        "Application services",
        "EF Core",
        "SQL Server",
      ],
      ["Webhook dispatcher", "Webhook endpoint"],
    ],
    architecture:
      "Nginx serves the React interface and proxies API requests. Application services coordinate domain rules and persistence through infrastructure implementations. EF Core writes to SQL Server. A separate worker handles queued webhook deliveries.",
    contribution:
      "I built the reservation lifecycle, database mappings, role policies and React interface. I also added test projects for the domain, application, infrastructure and API layers.",
    challenge: {
      problem:
        "Concurrent requests can read the same available quota, and a client retry can repeat a booking.",
      solution:
        "I used a RowVersion concurrency token on event pools to detect competing changes and idempotency keys to identify repeated requests. Reservation and quota changes share a commit with their audit entries.",
    },
    screenshots: [
      {
        file: "event-pools",
        width: 2048,
        height: 1173,
        caption: "Event pools",
        alt: "Three event pools showing remaining capacity, sales status and booking controls.",
      },
      {
        file: "reservations",
        width: 2048,
        height: 1174,
        caption: "Reservation history",
        alt: "Reservation table with quantities, creation times and confirmed, expired or cancelled states.",
      },
    ],
  },
  {
    slug: "apartcom",
    name: "ApartCom",
    subtitle: "Apartment Management Application",
    category: "Mobile",
    period: "February – May 2024",
    role: "Team Leader & Developer",
    repository: "https://github.com/Doga4635/apartment_management_app",
    logo: "ApartCom",
    summary:
      "A Flutter app that connects residents, building managers and caretakers for everyday requests and dues tracking.",
    overview:
      "Our graduation project brought apartment operations into one mobile app. Residents can request caretaker services and check payments, while managers review registrations and organize dues.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase Authentication",
      "Cloud Firestore",
    ],
    highlights: ["Flutter", "Dart", "Firebase"],
    features: [
      "Register a flat and select a building role.",
      "Review pending registrations as a manager.",
      "Track caretaker requests, including trash collection.",
      "View apartment dues and payment records.",
    ],
    flows: [
      [
        "Residents, managers and caretakers",
        "Flutter",
        "Firebase Authentication",
      ],
      ["Flutter", "Cloud Firestore"],
    ],
    architecture:
      "Firebase Authentication handles sign-in. The Flutter app reads and updates records in Cloud Firestore. A live query keeps the manager’s pending registration list in sync.",
    contribution:
      "I led the team, assigned tasks and worked on the app architecture, database design, Flutter screens and Firebase integration. I also tested registration scenarios with the approval workflow.",
    challenge: {
      problem:
        "Someone outside a building could register as a resident by selecting an apartment.",
      solution:
        "I designed a manager approval step. The app sets isAllowed to false for new non-manager registrations and shows those entries for review. A manager can then approve the registration.",
    },
    screenshots: [
      {
        file: "welcome",
        width: 623,
        height: 1280,
        caption: "Welcome screen",
        alt: "ApartCom welcome screen with a house icon and a button to get started.",
      },
      {
        file: "dashboard",
        width: 623,
        height: 1280,
        caption: "Resident dashboard",
        alt: "Main menu offering caretaker services and personal payment operations.",
      },
      {
        file: "registration",
        width: 623,
        height: 1280,
        caption: "Apartment registration",
        alt: "Empty registration form for role, building, floor and flat selection.",
      },
    ],
  },
  {
    slug: "smartlead-ai",
    name: "SmartLead AI",
    subtitle: "AI-Powered Lead Management & Career Advisor",
    category: "AI Integration",
    period: "July – August 2026",
    role: "Individual Developer",
    repository: "https://github.com/Doga4635/smartlead_ai",
    logo: "Callifex integration platform",
    summary:
      "A Flask backend for career guidance conversations and lead management on a Wix site.",
    overview:
      "Visitors can ask about a career change, follow up on earlier advice and submit their goals for further contact. The application combines a conversational advisor with a lead form and an administrative dashboard.",
    technologies: ["Python", "Flask", "Groq API", "SQLite", "Wix Velo"],
    highlights: ["Python", "Flask", "Groq API", "SQLite"],
    features: [
      "Send a question with the conversation history for context.",
      "Capture contact details and career goals through a form.",
      "Review submitted leads in the dashboard.",
    ],
    flows: [
      ["Flask routes", "AI service", "Groq API"],
      ["Flask routes", "Database module", "SQLite"],
    ],
    architecture:
      "The Wix Velo integration uses a Flask backend. Chat requests pass through the AI service to Groq. Lead requests use a separate database module that reads and writes SQLite records.",
    contribution:
      "I built the Flask routes and separated the AI service from the database functions. I configured CORS and loaded the Groq API key from the environment.",
    screenshots: [
      {
        file: "lead-form",
        width: 2047,
        height: 865,
        caption: "Lead capture form",
        alt: "Blank form for contact information, career goals, available study time and a message.",
      },
      {
        file: "chatbot",
        width: 1264,
        height: 1134,
        caption: "Career advisor",
        alt: "The advisor responding in Turkish to a question about entering software development.",
      },
    ],
  },
  {
    slug: "shoplist",
    name: "ShopList",
    subtitle: "E-Commerce Web Application",
    category: "Internship Team Project",
    period: "July – August 2023",
    role: "Backend Developer",
    summary:
      "An e-commerce application for sellers to manage listings and shoppers to filter products and build a cart.",
    overview:
      "I worked on ShopList during my software development internship at Monovi. Our five-developer team built workflows for managing a product catalog and shopping carts.",
    technologies: ["C#", ".NET 6", "ASP.NET Core MVC", "EF Core", "SQL Server"],
    highlights: ["C#", ".NET 6", "EF Core", "SQL Server"],
    features: [
      "Create, view, update and delete product listings.",
      "Organize products by category and filter the catalog.",
      "Adjust item quantities and remove products from a cart.",
    ],
    flows: [
      ["Product and cart actions", "ASP.NET Core MVC controllers", "HTTP API"],
    ],
    architecture:
      "The item and cart controllers send HTTP requests to the API. The project also includes EF Core entity mappings and SQL Server support in its data access layer.",
    contribution:
      "My work focused on backend APIs for product CRUD and shopping cart operations. I worked with the team to debug and test those workflows.",
    screenshots: [],
  },
  {
    slug: "movie-lottery",
    name: "Movie Lottery",
    subtitle: "Movie Library & Recommendation App",
    category: "Frontend",
    period: "May 2026",
    role: "Individual Developer",
    repository: "https://github.com/Doga4635/movie_lottery",
    demo: "https://movielottery.netlify.app/",
    logo: "Movie Lottery",
    summary:
      "A personal movie library that tracks watch status and picks a film at random from your watchlist.",
    overview:
      "Movie Lottery helps answer a familiar question when the watchlist gets long. What should I watch next? Add films, track what you’ve seen and let the app choose from the remaining titles.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "LocalStorage",
    ],
    highlights: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    features: [
      "Add, edit and remove movies.",
      "Filter by watch status and compare totals for watched and unwatched titles.",
      "Pick a random movie from the watchlist.",
    ],
    flows: [["React state", "FilmStorage", "LocalStorage"]],
    architecture:
      "React keeps the movie list in state and uses it for filtering, counts and random selection. The FilmStorage utility reads and saves the collection in the current browser’s local storage.",
    contribution:
      "I built the movie cards, entry form and watch-status filters in React and TypeScript. I implemented the random selection logic and browser persistence.",
    screenshots: [
      {
        file: "dashboard",
        width: 1906,
        height: 907,
        caption: "Movie library",
        alt: "Movie posters below watch-status filters, library totals and the random selection button.",
      },
      {
        file: "add-movie",
        width: 1907,
        height: 910,
        caption: "Add a movie",
        alt: "New movie form with fields for title, category, duration, release year and watch status.",
      },
    ],
  },
];

export function imagePath(project: Project, file: string) {
  return `/images/projects/${project.slug}/${file}.webp`;
}
