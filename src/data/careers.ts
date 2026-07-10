export type JobPosting = {
  id: string;
  title: string;
  type: string;
  location: string;
  experience: string;
  description: string;
};

/** Seed data — inserted into MongoDB once if the jobs collection is empty. */
export const DEFAULT_JOBS: Omit<JobPosting, "id">[] = [
  {
    title: "Full Stack Developer",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "2-5 years",
    description: "Join our engineering team to build scalable web applications using MERN.",
  },
  {
    title: "Mobile App Developer",
    type: "Full-time",
    location: "Jaipur",
    experience: "2-5 years",
    description: "Develop cross-platform mobile applications using React Native, Flutter, Swift.",
  },
  {
    title: "DevOps Engineer",
    type: "Full-time",
    location: "Jaipur / Remote",
    experience: "3-5 years",
    description: "Manage cloud infrastructure and implement CI/CD pipelines for our projects.",
  },
];
