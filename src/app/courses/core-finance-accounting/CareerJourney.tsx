"use client";
import { useState, useEffect } from "react";

interface Card {
  icon: string;
  title: string;
  description: string;
}

const tabData: { [key: string]: Card[] } = {
  "Skill Development": [
    {
      icon: "🎓",
      title: "Hands-On Training with Internships",
      description:
        "Participate in our internship opportunities to bridge the gap between theory and practice. Develop workplace-ready skills while working on tasks that mirror real-world scenarios.",
    },
    {
      icon: "🧩",
      title: "Industry-Driven Project Experience",
      description:
        "Engage in projects designed to meet market standards. Strengthen your portfolio with practical implementations that demonstrate your expertise and innovation.",
    },
    {
      icon: "📝",
      title: "Resume Writing Excellence",
      description:
        "Create an impactful resume that highlights your strengths and achievements effectively. Impress employers with a professional and tailored profile.",
    },
  ],
  "Interview Mastery": [
    {
      icon: "🎤",
      title: "Mock Interviews",
      description:
        "Practice interviews in a simulated environment to gain confidence and refine your answers.",
    },
    {
      icon: "🧠",
      title: "Behavioral Skills",
      description:
        "Learn to tackle behavioral questions and showcase your personality effectively.",
    },
    {
      icon: "📈",
      title: "Technical Assessment Prep",
      description:
        "Prepare for technical rounds with curated exercises and problem-solving sessions.",
    },
  ],
  "Career Placement": [
    {
      icon: "💼",
      title: "Job Readiness Program",
      description:
        "Get guidance on professional etiquettes and interview techniques to secure your dream job.",
    },
    {
      icon: "📑",
      title: "Portfolio Review",
      description:
        "Receive expert feedback on your portfolio to highlight your skills to potential employers.",
    },
    {
      icon: "🤝",
      title: "Placement Assistance",
      description:
        "Benefit from placement support and connect with companies looking for your skillset.",
    },
  ],
};

export default function CareerJourney() {
  const [activeTab, setActiveTab] = useState("Skill Development");
  const [currentCard, setCurrentCard] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 375);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const cards = tabData[activeTab];

  const nextCard = () => {
    setCurrentCard((prev) => (prev + 1) % cards.length);
  };

  const prevCard = () => {
    setCurrentCard((prev) => (prev - 1 + cards.length) % cards.length);
  };

  // Reset index when tab changes
  useEffect(() => {
    setCurrentCard(0);
  }, [activeTab]);

  return (
    <section className="py-10 px-6 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-4">
        Your Journey to <span className="text-blue-600">Professional Success</span>
      </h2>
      <p className="text-center text-gray-600 mb-12">
        Comprehensive training and support to launch and advance your career
      </p>

      {/* Tabs */}
      <div className="flex justify-center gap-4 mb-12 flex-wrap">
        {Object.keys(tabData).map((tab) => (
          <button
            key={tab}
            className={`px-6 py-2 rounded-full font-medium shadow-md transition ${
              activeTab === tab
                ? "bg-purple-600 text-white"
                : "bg-white text-gray-800 hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Cards */}
      {isMobile ? (
        <div className="flex flex-col items-center gap-4">
          <div className="p-6 w-full max-w-sm bg-white rounded-xl shadow hover:shadow-lg transition border-t-4 border-purple-600">
            <div className="text-4xl mb-4 text-purple-600">{cards[currentCard].icon}</div>
            <h3 className="font-semibold text-lg mb-2">{cards[currentCard].title}</h3>
            <p className="text-gray-600 text-sm">{cards[currentCard].description}</p>
          </div>

          {/* Mobile navigation buttons */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={prevCard}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
            >
              Previous
            </button>
            <button
              onClick={nextCard}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg shadow hover:bg-purple-700 transition"
            >
              Next
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition border-t-4 border-purple-600"
            >
              <div className="text-4xl mb-4 text-purple-600">{card.icon}</div>
              <h3 className="font-semibold text-lg mb-2">{card.title}</h3>
              <p className="text-gray-600 text-sm">{card.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
