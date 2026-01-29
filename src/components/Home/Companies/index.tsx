"use client";

import Image from "next/image";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Array of trusted companies (use static paths)
const TrustedCompanies = [
  { name: "Company 1", imgSrc: "/images/companies/KPMG.png" },
  { name: "Company 2", imgSrc: "/images/companies/pwc.png" },
  { name: "Company 3", imgSrc: "/images/companies/TCS.png" },
  { name: "Company 4", imgSrc: "/images/companies/Wipro.png" },
  { name: "Company 5", imgSrc: "/images/companies/BSG.png" },
  { name: "Company 6", imgSrc: "/images/companies/IBM.png" },
];

const Companies: React.FC = () => {
  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
    cssEase: "linear",
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 700,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
      {
        breakpoint: 500,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: false,
        },
      },
    ],
  };

  return (
    <section className="text-center py-14 border-b">
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <h2 className="text-midnight_text text-2xl font-semibold mb-10">
          Trusted by companies of all sizes
        </h2>
        <Slider {...settings}>
          {TrustedCompanies.map((item, index) => (
            <div key={index} className="flex justify-center">
              <Image
                src={item.imgSrc}
                alt={item.name}
                width={116}
                height={36}
                priority
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Companies;
