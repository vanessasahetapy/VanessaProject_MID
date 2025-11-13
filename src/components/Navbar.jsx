import React from "react";
import { Link } from "react-scroll";

export default function Navbar() {
  return (
    <nav className="bg-dark text-white flex justify-between items-center px-10 py-5 fixed top-0 w-full z-50 shadow-lg">
      <h1 className="text-2xl font-bold text-pink-400">Vanessa's cv</h1>
      <ul className="flex space-x-8">
        {["Home", "About", "Projects", "Contact"].map((item) => (
          <li key={item}>
            <Link
              to={item.toLowerCase()}
              smooth={true}
              duration={500}
              className="cursor-pointer hover:text-pink-400 transition"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
      <button className="bg-pink-400 text-white px-5 py-2 rounded-full hover:bg-pink-500 transition">
        Let's Talk
      </button>
    </nav>
  );
}
