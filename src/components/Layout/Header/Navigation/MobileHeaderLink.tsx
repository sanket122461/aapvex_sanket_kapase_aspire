"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HeaderItem } from "../../../../types/menu";

const MobileHeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const path = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  // Close submenu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setSubmenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Check if this link is active
  const isActive =
    path === `/${item.href}` ||
    (item.submenu?.some((subItem) => path === subItem.href) ?? false);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Main menu item */}
      {item.submenu ? (
        <button
          onClick={() => setSubmenuOpen(!submenuOpen)}
          className={`flex items-center justify-between w-full py-2 px-3 font-medium rounded-md focus:outline-none transition-colors ${
            isActive ? "bg-gray-200 text-black" : "text-black hover:bg-gray-100"
          }`}
        >
          {item.label}
          {/* Arrow icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`w-5 h-5 ml-2 transition-transform duration-300 ${
              submenuOpen ? "rotate-180" : "rotate-0"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      ) : (
        <Link
          href={item.href}
          className={`flex items-center justify-between w-full py-2 px-3 font-medium rounded-md transition-colors ${
            isActive ? "bg-gray-200 text-black" : "text-black hover:bg-gray-100"
          }`}
        >
          {item.label}
        </Link>
      )}

      {/* Submenu */}
      {item.submenu && (
        <div
          className={`overflow-hidden transition-[max-height] duration-300 ease-in-out mt-1 rounded-md shadow-inner bg-gray-50 ${
            submenuOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          {item.submenu.map((subItem, index) => {
            const subIsActive = path === subItem.href;
            return (
              <Link
                key={index}
                href={subItem.href}
                className={`block py-2 px-3 text-black rounded-md hover:bg-gray-200 transition-colors ${
                  subIsActive ? "bg-gray-200 font-semibold" : ""
                }`}
              >
                {subItem.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MobileHeaderLink;
