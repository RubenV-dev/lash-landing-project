import React, { useState } from "react";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // REMOVED 'overflow-hidden' so the dropdown isn't clipped out of view
    <nav className="rounded-lg border shadow-lg z-50 p-2 bg-white border-slate-200 shadow-slate-950/5 sticky top-0 mx-auto w-full flex flex-col">
      {/* Top Main Bar Container */}
      <div className="flex items-center w-full">
        <a
          href="#main-container"
          className="font-sans antialiased text-sm text-current ml-2 mr-2 block py-1 font-semibold"
        >
          JennBdaGem
        </a>

        <hr className="ml-1 mr-1.5 hidden h-5 w-px border-l border-t-0 border-secondary-dark lg:block" />

        {/* Desktop Navigation (Strictly hidden on mobile screens) */}
        <div className="hidden lg:block">
          <ul className="flex flex-row items-center gap-x-3">
            <li>
              <a
                href="#service-section"
                className="font-sans antialiased text-sm text-current flex items-center gap-x-2 p-1 hover:text-primary"
              >
                <svg
                  width="1.5em"
                  height="1.5em"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  color="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    d="M7 18H10.5H14"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M7 14H7.5H8"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M7 10H8.5H10"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M7 2L16.5 2L21 6.5V19"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M3 20.5V6.5C3 5.67157 3.67157 5 4.5 5H14.2515C14.4106 5 14.5632 5.06321 14.6757 5.17574L17.8243 8.32426C17.9368 8.43679 18 8.5894 18 8.74853V20.5C18 21.3284 17.3284 22 16.5 22H4.5C3.67157 22 3 21.3284 3 20.5Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M14 5V8.4C14 8.73137 14.2686 9 14.6 9H18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                Services
              </a>
            </li>
            <li>
              <a
                href="#about-me-section"
                className="font-sans antialiased text-sm text-current flex items-center gap-x-2 p-1 hover:text-primary"
              >
                <svg
                  width="1.5em"
                  height="1.5em"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  color="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M4.271 18.3457C4.271 18.3457 6.50002 15.5 12 15.5C17.5 15.5 19.7291 18.3457 19.7291 18.3457"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M12 12C13.6569 12 15 10.6569 15 9C15 7.34315 13.6569 6 12 6C10.3431 6 9 7.34315 9 9C9 10.6569 10.3431 12 12 12Z"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                </svg>
                About Me
              </a>
            </li>
            <li>
              <a
                href="#faq-section"
                className="font-sans antialiased text-sm text-current flex items-center gap-x-2 p-1 hover:text-primary"
              >
                <svg
                  width="1.5em"
                  height="1.5em"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  color="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    d="M7 6L17 6"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M7 9L17 9"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M9 17H15"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  ></path>
                  <path
                    d="M3 12H2.6C2.26863 12 2 12.2686 2 12.6V21.4C2 21.7314 2.26863 22 2.6 22H21.4C21.7314 22 22 21.7314 22 21.4V12.6C22 12.2686 21.7314 12 21.4 12H21M3 12V2.6C3 2.26863 3.26863 2 3.6 2H20.4C20.7314 2 21 2.26863 21 2.6V12M3 12H21"
                    stroke="currentColor"
                  ></path>
                </svg>
                FAQ
              </a>
            </li>
          </ul>
        </div>

        {/* Book Now Button */}
        <button className="inline-flex border font-sans font-medium text-center transition-all duration-300 ease-in disabled:opacity-50 text-sm rounded-md py-1 px-3 shadow-sm bg-slate-800 border-slate-800 text-slate-50 hover:bg-slate-700 hover:border-slate-700 hidden sm:block ml-auto">
          Book Now
        </button>

        {/* Hamburger Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)} // CONNECTED REACT STATE CLICK TRIGGER
          aria-expanded={isOpen}
          className={`place-items-center border align-middle select-none font-sans font-medium text-center transition-all duration-300 ease-in text-sm min-w-[34px] min-h-[34px] rounded-md bg-transparent border-transparent text-slate-800 hover:bg-slate-100 shadow-none ml-auto grid lg:hidden cursor-pointer sm:ml-4`}
        >
          <svg
            width="1.5em"
            height="1.5em"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            color="currentColor"
            className="h-4 w-4"
          >
            {isOpen ? (
              // Dynamic close "X" pattern switch when opened
              <path
                d="M6 18L18 6M6 6l12 12"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
              ></path>
            ) : (
              <>
                <path
                  d="M3 5H21"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M3 12H21"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
                <path
                  d="M3 19H21"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </>
            )}
          </svg>
        </button>
      </div>

      {/* NEW MOBILE PANEL DROPDOWN CONTAINER (Pure Tailwind Height Animation) */}
      <div
        className={`lg:hidden grid transition-all duration-300 ease-in-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100 mt-2"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="flex flex-col gap-y-2 p-2 border-t border-slate-100">
            <li>
              <a
                href="#service-section"
                onClick={() => setIsOpen(false)}
                className="font-sans antialiased text-sm text-slate-700 flex items-center gap-x-2 py-2 px-1 hover:text-primary rounded-md hover:bg-slate-50"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="#about-me-section"
                onClick={() => setIsOpen(false)}
                className="font-sans antialiased text-sm text-slate-700 flex items-center gap-x-2 py-2 px-1 hover:text-primary rounded-md hover:bg-slate-50"
              >
                About Me
              </a>
            </li>
            <li>
              <a
                href="#faq-section"
                onClick={() => setIsOpen(false)}
                className="font-sans antialiased text-sm text-slate-700 flex items-center gap-x-2 py-2 px-1 hover:text-primary rounded-md hover:bg-slate-50"
              >
                FAQ
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
