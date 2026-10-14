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
  },
  {
    id: "11",
    slug: "fluid-state",
    title: "FLUID STATE",
    category: "Experimental 3D Animation",
    client: "Morphology",
    year: "2024",
    color: "#8b5cf6",
    description: "Liquid chrome simulations exploring surface tension and zero-gravity metamorphosis under shifting polarized studio lighting.",
    image: "/projects/project-11.jpg",
    aspect: "portrait"
  },
  {
    id: "12",
    slug: "signal-noise",
    title: "SIGNAL / NOISE",
    category: "Brand Identity System",
    client: "Synapse Network",
    year: "2024",
    color: "#10b981",
    description: "A responsive graphic identity generated from ambient radio telemetry and fiber optic traffic density across continental backbones.",
    image: "/projects/project-12.jpg",
    aspect: "standard"
  },
  {
    id: "13",
    slug: "echo",
    title: "ECHO",
    category: "Immersive Digital Experience",
    client: "Vela Interactive",
    year: "2024",
    color: "#3b82f6",
    description: "A spatial browser voyage through infinite optical chambers. Procedural geometries pulse in synchronization with binaural audio cues.",
    image: "/projects/project-13.jpg",
    aspect: "standard"
  },
  {
    id: "14",
    slug: "synthetic-nature",
    title: "SYNTHETIC NATURE",
    category: "Fluid Simulation",
    client: "BioGenerative",
    year: "2024",
    color: "#f97316",
    description: "Artificial ecosystems simulating organic cell division, algorithmic foliage growth, and bioluminescent deep-sea organisms.",
    image: "/projects/project-14.jpg",
    aspect: "standard"
  },
  {
    id: "15",
    slug: "other-frequencies",
    title: "OTHER FREQUENCIES",
    category: "Sound-Reactive Experiment",
    client: "Oscillator",
    year: "2023",
    color: "#d946ef",
    description: "Laser interferometry and high-voltage plasma simulations visualizing subsonic frequencies beyond the spectrum of human audition.",
    image: "/projects/project-15.jpg",
    aspect: "compact"
  },
  {
    id: "16",
    slug: "motion-studies",
    title: "MOTION STUDIES",
    category: "Conceptual Automotive",
    client: "Aero Dynamics",
    year: "2023",
    color: "#6366f1",
    description: "Sculptural aerodynamic visualizations mapping laminar airflow and turbulence vectors over conceptual electric hypercars.",
    image: "/projects/project-16.jpg",
    aspect: "standard"
  },
  {
    id: "17",
    slug: "between-dimensions",
    title: "BETWEEN DIMENSIONS",
    category: "Creative Coding",
    client: "Null Pointer",
    year: "2023",
    color: "#14b8a6",
    description: "Real-time non-Euclidean spatial shader puzzles created with custom WebGL compute kernels and LiDAR point clouds.",
    image: "/projects/project-17.jpg",
    aspect: "standard"
  },
  {
    id: "18",
    slug: "visual-experiments",
    title: "VISUAL EXPERIMENTS",
    category: "Title Sequence & Motion",
    client: "Monochrome Lab",
    year: "2023",
    color: "#f43f5e",
    description: "An archival montage of analog tape distortion, CRT raster scanlines, and optical slit-scan photography experiments.",
    image: "/projects/project-18.jpg",
    aspect: "standard"
  }
];
