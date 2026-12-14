import type { CertificationItem, EducationItem } from "@/types/portfolio";

export const educationData: EducationItem[] = [
  {
    degree: "M.Sc. Data Science",
    institution: "Vellore Institute of Technology",
    gpa: "GPA 8.9/10",
    period: "September 2022 – May 2024",
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "SRM Institute of Science and Technology",
    gpa: "GPA 9.43/10",
    period: "July 2019 – April 2022",
  },
];

export const certificationsData: CertificationItem[] = [
  {
    issuer: "Coursera",
    title: "Machine Learning Specialization",
  },
  {
    issuer: "Coursera",
    title: "Deep Learning Specialization",
  },
  {
    issuer: "NPTEL",
    title: "Deep Learning",
    highlight: "Topper",
  },
  {
    issuer: "NPTEL",
    title: "Machine Learning",
  },
  {
    issuer: "LinkedIn Learning",
    title: "Power BI for Data Analysts",
  },
  {
    issuer: "LinkedIn Learning",
    title: "Intermediate SQL for Data Scientists",
  },
];
