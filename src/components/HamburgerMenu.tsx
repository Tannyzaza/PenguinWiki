import { useState } from "react";


export function HamburgerMenu() {
  const [open, setOpen] = useState(false);


  return (
    
    <div className="relative">
      <button
        className="flex flex-col justify-center items-center w-10 h-10 focus:outline-none"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span
          className={`block h-0.5 w-6 bg-gray-800 transition-transform duration-300 ${
            open ? "rotate-45 translate-y-1.5" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-6 bg-gray-800 my-1 transition-opacity duration-300 ${
            open ? "opacity-0" : ""
          }`}
        />
        <span
          className={`block h-0.5 w-6 bg-gray-800 transition-transform duration-300 ${
            open ? "-rotate-45 -translate-y-1.5" : ""
          }`}
        />
      </button>
      {open && (
        <div className="absolute left-0 mt-2 w-40 bg-white shadow-lg rounded-lg py-2 z-50">
          <a href="/" className="block px-4 py-2 hover:bg-gray-100">
            Home
          </a>
          <a href="/Category" className="block px-4 py-2 hover:bg-gray-100">
            Content
          </a>
        </div>
      )}
    </div>
  );
}