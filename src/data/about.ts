// Real content ported from maitriiinfotech.com/about.
import { Target, Eye, Lightbulb, Award, Users, Heart, ShieldCheck, Rocket } from "lucide-react";

export const MISSION_VISION = [
  {
    icon: Target,
    title: "Our Mission",
    body: "At Maitrii, we focus to integrate AI technology accessible to businesses of all sizes, providing them with the tools to overcome challenges, unlock new potentials, and create a positive impact on their industries.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    body: "Our aim is to lead the way in developing transformative AI solutions that improve business efficiency, foster innovation, and drive sustainable growth in industries across the globe.",
  },
];

export const ABOUT_STATS = [
  { value: 10, suffix: "+", label: "Years IT Experience" },
  { value: 50, suffix: "+", label: "Projects Delivered" },
  { value: 20, suffix: "+", label: "Happy Clients" },
  { value: 1200, suffix: "+", label: "Students Trained" },
];

export const ABOUT_VALUES = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "Constantly pushing boundaries to deliver cutting-edge solutions.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "Committed to the highest standards of quality in everything we do.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working together with clients as true partners in success.",
  },
  {
    icon: Heart,
    title: "Integrity",
    description: "Building trust through transparency and ethical practices.",
  },
  {
    icon: ShieldCheck,
    title: "Reliability",
    description: "Delivering dependable systems our clients can build their business on.",
  },
  {
    icon: Rocket,
    title: "Ownership",
    description: "Taking full accountability for outcomes, from first line of code to launch.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
  email: string;
  /** Optional dedicated profile page (e.g. the leadership SEO pages). */
  profileUrl?: string;
};

export const LEADERSHIP_TEAM: TeamMember[] = [
  {
    name: "Kanishk Goyal",
    role: "Director",
    bio: "Building great products goes beyond writing code — it's about merging innovation with business vision. True success comes when technology partners and clients collaborate toward a shared, scalable goal.",
    image: "/maitriiinfotechmedia/team/kanishk-goyal.jpg",
    linkedin: "#",
    email: "info@maitriiinfotech.com",
  },
  {
    name: "Utkarsh Goyal",
    role: "Director",
    bio: "Technology has immense potential to uplift human capabilities. What truly matters is how we identify the right problems to solve and apply tech with clarity and purpose.",
    image: "/maitriiinfotechmedia/team/utkarsh-goyal.png",
    linkedin: "#",
    email: "utkarsh@maitriiinfotech.com",
    profileUrl: "/about/utkarsh-goyal",
  },
    {

      name: "Dileep Rajoriya",
      role: "DevOps Engineer",
      bio: "Dileep is a skilled DevOps Engineer who manages servers, AWS S3, and cloud infrastructure to keep everything running smoothly. He ensures reliable deployments, scalable architecture, and seamless CI/CD pipelines across all projects.",
      image: "/ourTeam/deelip.png",
      linkedin: "#",
      email: "deelip.rajoriya@maitriiinfotech.com"
    },


  { 
    name: "Anjali Jangid",
    role: "FullStack Developer",
    bio: "Anjali is a skilled FullStack Developer with a passion for creating seamless user experiences. She excels in both front-end and back-end development, bringing innovative solutions to complex problems.",
    image: "/ourTeam/anjli.jpg",
    linkedin: "#",
    email: "anjali.jangid@maitriiinfotech.com"
  },
  {
    name: "Arvind Kumawat",
    role: "FullStack Developer",
    bio: "Arvind is a dedicated FullStack Developer who builds clean, reliable web applications end to end. He pairs solid engineering fundamentals with a sharp eye for detail to turn ideas into polished, production-ready products.",
    image: "/ourTeam/arvindkumawat.jpg",
    linkedin: "#",
    email: "arvind.kumawat@maitriiinfotech.com"
  },
  {
    name: "Kartik Sharma",
    role: "FullStack Developer",
    bio: "Kartik is a versatile FullStack Developer who thrives on building scalable, performant web applications. With a strong command of modern frameworks and a keen eye for detail, he turns complex requirements into elegant, user-friendly solutions.",
    image: "/ourTeam/kartik.jpg",
    linkedin: "#",
    email: "kartik.sharma@maitriiinfotech.com"
  },
  { 
    name: "Vishvajeet Shukla",
    role: "FullStack Developer",
    bio: "Vishvajeet is a talented FullStack Developer with expertise in building robust web applications. He is dedicated to delivering high-quality code and innovative solutions that enhance user experiences.",
    image: "/ourTeam/vishvajeetshukla.in.png",
    linkedin: "#",
    email: "vishvajeet.shukla@maitriiinfotech.com"

  }
];
