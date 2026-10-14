export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  client: string;
  year: string;
  color: string;
  description: string;
  image: string;
  aspect?: "standard" | "featured" | "portrait" | "compact";
}

export const projects: Project[] = [
  {
    id: "01",
    slug: "chromatic-dreams",
    title: "CHROMATIC DREAMS",
    category: "Abstract Motion Design",
    client: "Prism Lab",
    year: "2026",
    color: "#ff6b00",
    description: "An optical investigation into fluid chromatic light and micro-refractions. Generative fluid simulations interacting with dynamic spectral gradients.",
    image: "/projects/project-01.jpg",
    aspect: "featured"
  },
  {
    id: "02",
    slug: "sonic-forms",
    title: "SONIC FORMS",
    category: "Experimental Typography",
    client: "Resonance Sound",
    year: "2026",
    color: "#00f0ff",
    description: "Translating acoustic transients into mutable typographic structures. Dynamic glyphs deform and recombine based on sub-bass resonance and spectral analysis.",
    image: "/projects/project-02.jpg",
    aspect: "standard"
  },
  {
    id: "03",
    slug: "beyond-the-frame",
    title: "BEYOND THE FRAME",
    category: "Digital Art Direction",
    client: "Atelier N",
    year: "2025",
    color: "#1ee389",
    description: "Spatial artwork exploring orbital geometries and mathematical harmonics. A multi-layered visual identity created for an international digital art biennial.",
    image: "/projects/project-03.jpg",
    aspect: "featured"
  },
  {
    id: "04",
    slug: "digital-matter",
    title: "DIGITAL MATTER",
    category: "Futuristic Technology",
    client: "Quantum Dynamics",
    year: "2025",
    color: "#7928ca",
    description: "Prototyping tangible interactions with quantum computing architectures. Nanoscopic circuitry visuals paired with real-time microscopic data capture.",
    image: "/projects/project-04.jpg",
    aspect: "standard"
  },
  {
    id: "05",
    slug: "afterimage",
    title: "AFTERIMAGE",
    category: "Music Visual Identity",
    client: "Lumina Records",
    year: "2025",
    color: "#ff007a",
    description: "A generative light sculpture that leaves persistent phosphor trails. Interactive stage visuals responding to live synthesizer polyphony.",
    image: "/projects/project-05.jpg",
    aspect: "portrait"
  },
  {
    id: "06",
    slug: "nocturne",
    title: "NOCTURNE",
    category: "Cinematic Short-Film",
    client: "Midnight Cinema",
    year: "2025",
    color: "#0070f3",
    description: "Atmospheric narrative exploring memory erosion across deserted brutalist structures. Shot on custom anamorphic optics under monochromatic twilight.",
    image: "/projects/project-06.jpg",
    aspect: "standard"
  },
  {
    id: "07",
    slug: "void-form",
    title: "VOID FORM",
    category: "Architectural Visualisation",
    client: "Brutalist Space",
    year: "2025",
    color: "#ffffff",
    description: "Monolithic concrete volumes juxtaposed with ethereal volumetric shadow. A masterclass in spatial tension and brutalist proportions.",
    image: "/projects/project-07.jpg",
    aspect: "standard"
  },
  {
    id: "08",
    slug: "parallel-worlds",
    title: "PARALLEL WORLDS",
    category: "Fashion Campaign",
    client: "Maison Avant",
    year: "2025",
    color: "#eab308",
    description: "Haute couture captured at the intersection of haute digital craft and physical drapery. High-contrast silhouettes traversing surrealist dunes.",
    image: "/projects/project-08.jpg",
    aspect: "compact"
  },
  {
    id: "09",
    slug: "future-objects",
    title: "FUTURE OBJECTS",
    category: "Product Launch Campaign",
    client: "Kinetix Studio",
    year: "2024",
    color: "#ec4899",
    description: "Industrial design launch film celebrating precision engineering and aerospace-grade materials through macro kinetic cinematography.",
    image: "/projects/project-09.jpg",
    aspect: "standard"
  },
  {
    id: "10",
    slug: "soft-machines",
    title: "SOFT MACHINES",
    category: "Editorial Design",
    client: "Paper & Code",
    year: "2024",
    color: "#06b6d4",
    description: "A limited-edition monograph dissecting early cybernetics and computational philosophy with swiss modernist typographic discipline.",
    image: "/projects/project-10.jpg",
    aspect: "standard"
  }
];
