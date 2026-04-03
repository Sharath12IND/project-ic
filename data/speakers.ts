export interface Speaker {
  id: string;
  name: string;
  role: string;
  featured?: boolean;
  image?: string;
  bio?: string;
  profile?: string;
}

export const speakersList: Speaker[] = [
  {
    id: "rajeev-chandrashekar",
    name: "Rajeev Chandrashekar",
    role: "Chief Guest (TBC)",
    featured: true,
    image: "/speakers/featured/place_holder.webp"
  },
  {
    id: "dr-g-satish-reddy",
    name: "Dr. G. Satish Reddy",
    role: "Guest of Honor (TBC)",
    featured: true,
    image: "/speakers/featured/place_holder.webp"
  },
  {
    id: "dr-somnath",
    name: "Dr. Somnath",
    role: "Guest of Honor (TBC)",
    featured: true,
    image: "/speakers/featured/place_holder.webp"
  },
  {
    id: "srikanth-chandrasekaran",
    name: "Srikanth Chandrasekaran",
    role: "Country Head and Senior Director for IEEE India",
    image: "/speakers/srikanth_chandrasekaran.jpeg",
    profile: "https://www.linkedin.com/in/srichandra-ieee/",
    bio: ""
  },
  {
    id: "mr-ravi-eswarapu",
    name: "Mr. Ravi Eswarapu",
    role: "CEO - Ratan Tata Innovation Hub (RTIH) Visakhapatnam",
    image: "/speakers/ravi_eswarapu.jpeg",
    profile: "https://www.linkedin.com/in/ravieswarapu/",
    bio: "Ravi Eswarapu has 28 years of experience in heading Business, Strategy, Sales, Operations & Corporate Quality across the globe for large corporate and start-ups."
  },
  {
    id: "h-sudarsana-rao",
    name: "H. Sudarsana Rao",
    role: "Vice - Chancellor, JNTUA",
    image: "/speakers/sudarsana_rao.jpg",
    profile: "https://www.jntua.ac.in/profile/vice-chancellor",
  },
  {
    id: "mr-hafeez-basha",
    name: "Mr. Hafeez Basha",
    role: "CEO - Ratan Tata Innovation Hub (RTIH) Anantapur Spoke",
    image: "/speakers/hafeez_basha.jpeg",
    profile: "https://www.linkedin.com/in/drhafeezbasha/",
    bio: "Dr. R. Hafeez Basha exemplifies Leadership & Innovation, currently working as CEO - Ratan Tata Innovation Hub (RTIH) Anantapur Spoke, Government of Andhra Pradesh."
  }
];
