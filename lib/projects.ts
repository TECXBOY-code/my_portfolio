export type FeaturedProject = {
  name: string
  status: string
  problem?: string
  solution?: string
  role?: string
  tech?: string[]
  highlight?: string
  summary?: string
}

export type OtherProject = {
  name: string
  status: string
  description: string
}

export const featuredProjects: FeaturedProject[] = [
  {
    name: "SwiftRelief",
    status: "Prototype in progress",
    problem: "Limited access to safe public sanitation on busy Freetown streets.",
    solution: "Modular, solar-powered, relocatable pay-per-use public toilets.",
    role: "Part of a team of two—an architecture student and a software engineering student. My role is the software engineering side of concept, proposal and prototype planning.",
    highlight: "Advanced to Phase 2 (BUILD), Global Sustainability Challenge 2026–27.",
  },
  {
    name: "UniHub",
    status: "Planning and development",
    problem: "Paperwork, printing costs and scattered assignment management in universities.",
    solution:
      "A collaboration platform for assignments, communication and resource sharing, with student, lecturer and admin roles.",
    role: "Founder.",
    tech: ["React", "FastAPI", "Supabase", "Cloudinary", "Render"],
  },
  {
    name: "Smart Campus Navigation (CampusWay)",
    status: "Design and planning",
    problem: "Finding rooms and facilities on the Limkokwing Sierra Leone campus.",
    solution:
      "A campus navigation app with search, QR checkpoints to set your position, step counting and accessibility settings including voice assistance. Includes the CampusWay Human Computer Interaction group project.",
    role: "Part of the CampusWay Human Computer Interaction group project.",
    tech: ["React Native", "QGIS", "QField", "GeoPackage"],
  },
  {
    name: "HEACO",
    status: "Research and planning",
    summary: "A WhatsApp-first business companion app for small traders in Sierra Leone.",
  },
]

export const otherProjects: OtherProject[] = [
  {
    name: "FanaMakit",
    status: "Coursework group project",
    description: "Marketplace app in FlutterFlow (Mobile Commerce Systems).",
  },
  {
    name: "PowerTrackSL",
    status: "University group project",
    description: "Electricity outage tracking website for Sierra Leone. I produced a build specification.",
  },
  {
    name: "SaloneBlood",
    status: "Coursework",
    description: "Blood registry landing page aligned with the SDGs.",
  },
  {
    name: "SnapMe",
    status: "In development",
    description: "iOS yearbook app in Swift and SwiftUI.",
  },
  {
    name: "Data Structures & Algorithms",
    status: "Team lead",
    description: "Tower of Hanoi, tree traversals, Huffman coding, Dijkstra’s and Prim’s algorithms.",
  },
  {
    name: "Rural Health Centre Network",
    status: "Coursework",
    description: "Network design in Cisco Packet Tracer.",
  },
  {
    name: "Design",
    status: "Coursework",
    description: "AA Garage corporate identity (logo, letterhead, business card, mockups) and poster design.",
  },
]
