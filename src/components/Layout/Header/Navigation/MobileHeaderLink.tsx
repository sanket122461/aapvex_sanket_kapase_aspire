import { useState } from "react";
import Link from "next/link";
import { HeaderItem } from "../../../../types/menu";

const MobileHeaderLink: React.FC<{ item: HeaderItem }> = ({ item }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const handleToggle = () => setSubmenuOpen(!submenuOpen);

  return (
    <div className="relative w-full">
      {/* For items with submenu, use button instead of Link */}
      {item.submenu ? (
        <button
          onClick={handleToggle}
          className="flex items-center justify-between w-full py-2 px-3 text-black font-medium focus:outline-none hover:bg-gray-100 rounded-md"
        >
          {item.label}
          {/* Arrow Icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.5em"
            height="1.5em"
            viewBox="0 0 24 24"
            className={`transition-transform duration-200 ${
              submenuOpen ? "rotate-180" : ""
            }`}
          >
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="m7 10l5 5l5-5"
            />
          </svg>
        </button>
      ) : (
        <Link
          href={item.href}
          className="flex items-center justify-between w-full py-2 px-3 text-black font-medium focus:outline-none hover:bg-gray-100 rounded-md"
        >
          {item.label}
        </Link>
      )}

      {/* Submenu */}
      {submenuOpen && item.submenu && (
        <div className="bg-gray-50 p-2 mt-1 rounded-md shadow-inner">
          {item.submenu.map((subItem, index) => (
            <Link
              key={index}
              href={subItem.href}
              className="block py-2 px-3 text-black hover:bg-gray-200 rounded-md"
            >
              {subItem.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default MobileHeaderLink;
