import { Metadata } from "next";
import SAPHRSuccessFactorsCourse from "./HRGeneralistCourse";
import HRGeneralistCourse from "./HRGeneralistCourse";

export const metadata: Metadata = {
  title: "HR Generalist Training Course | Practical HR Certification",

  description:
    "Learn practical HR Generalist skills for real jobs. Industry-aligned training for freshers, professionals, and career switchers. Enquire now.",

  keywords: [
    "HR Generalist Course",
    "HR Training Institute",
    "HR Course for Freshers",
    "HR Generalist Certification",
    "Human Resource Training",
    "Practical HR Course",
    "HR Career Course",
  ],

  openGraph: {
    title: "HR Generalist Training Course | Practical HR Certification",
    description:
      "Learn practical HR Generalist skills for real jobs. Industry-aligned training for freshers, professionals, and career switchers. Enquire now.",
    type: "website",
  },
};

export default function Page() {
  return <HRGeneralistCourse />;
}
