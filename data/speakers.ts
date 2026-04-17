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
    id: "ravikiran-annaswamy",
    name: "Ravikiran Annaswamy",
    role: "CEO and Co-Founder - Numocity Technologies",
    image: "/speakers/ravikiran-annaswamy.jpeg",
    profile: "https://www.linkedin.com/in/aravikiran/",
    bio: "Ravikiran Annaswamy is the Co-founder and CEO of Numocity Technologies. He is very passionate about clean mobility and is contributing to accelerating Electric Mobility in India and world market. His strategy is on using IOT, Analytics and Deep Learning to accelerate adoption of Electric vehicles and innovate through new business models of Energy as a service."
  },
  {
    id: "mustafa-wajid",
    name: "Mustafa Wajid",
    role: "Chaiman - MEHER Group",
    image: "/speakers/mustafa-wajid.webp",
    profile: "https://www.linkedin.com/in/mustafa-wajid-05075345/",
    bio: "An accomplished entrepreneur - engineer, Mr. Wajid began his entrepreneurial journey in 1977 at the age of 16 in a manufacturing start up called MEHER Capacitors. Working and studying in parallel he graduated as an Electrical Engineer in 1984, with Distinction."
  },
  {
    id: "vijaya-deepti-p-h",
    name: "Vijaya Deepti P H",
    role: "Member - Board of Directors and Supporting Initiatives in the Social Sector",
    image: "/speakers/vijaya-deepti.jpeg",
    profile: "https://www.linkedin.com/in/vdeepti/",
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
    image: "/speakers/sudarsana-rao.jpeg",
    profile: "https://www.jntua.ac.in/profile/vice-chancellor",
  },
];
