import { HeaderItem } from "@/types/menu";
import React from "react";

export const headerData: HeaderItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Courses",
    href: "courses",
    submenu: [
      {
        label: "HR Generalist Course",
        href: "/courses/hr-generalist",
      },
      {
        label: "SAP HR SuccessFactors Training",
        href: "/courses/hr-success-factors",
      },
      {
        label: "Core Finance & Accounting Training",
        href: "/courses/core-finance-accounting",
      },
      {
        label: "SERVICENOW TRAINING",
        href: "/courses/servicenow",
      },
      {
        label: "Executive Account & Finance Training",
        href: "/courses/executive-account-finance",
      },
      {
        label: "Power BI Training",
        href: "/courses/power-bi",
      },
      {
        label: "Data Analytics Training",
        href: "/courses/Data-Analytics-Training",
      }
      
    ]
  },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact" },
  { label: "Testimonial", href: "/#testimonial" },
  { label: "Docs", href: "/documentation" },
];
