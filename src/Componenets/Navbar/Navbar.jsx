import React from "react";

const Navbar = () => {
  return (
    <div className="w-full bg-white">
      <div
        id="_161_3214__Nav_bar"
        className="container py-4 mx-auto flex justify-between items-center"
      >
        {/* logo */}
        <div id="_161_3215__Logo" className="inline-flex min-w-[182px]">
          <div className="relative left-1 flex justify-center items-center">
            {" "}
            <img
              id="_161_3217__Vector"
              src="assets/images/vector_1.svg"
              alt="Vector"
              className="absolute"
            />
            <img
              id="_161_3218__Vector"
              src="assets/images/vector_2.svg"
              alt="Vector"
              className="transform"
            />
          </div>
          <img
            id="_161_3216__Vector"
            src="assets/images/vector.svg"
            alt="Vector"
            className=""
          />
        </div>

        {/* navbar */}
        <ul className=" justify-between hidden">
          <li>
            {" "}
            <span
              className="whitespace-nowrap bg-[rgba(30,30,30,1.00)] bg-clip-text text-transparent not-italic text-[1.375rem] font-semibold"
              style={{
                fontFamily: "Inter",
              }}
            >
              Home
            </span>
          </li>
          <li>
            {" "}
            <span
              className="whitespace-nowrap bg-[rgba(83,83,83,1.00)] bg-clip-text text-transparent not-italic text-[1.375rem] font-semibold"
              style={{
                fontFamily: "Inter",
              }}
            >
              Services
            </span>
          </li>
          <li>
            {" "}
            <span
              className="whitespace-nowrap bg-[rgba(83,83,83,1.00)] bg-clip-text text-transparent not-italic text-[1.375rem] font-semibold"
              style={{
                fontFamily: "Inter",
              }}
            >
              Contact
            </span>
          </li>
          <li>
            {" "}
            <span
              className="whitespace-nowrap bg-[rgba(83,83,83,1.00)] bg-clip-text text-transparent not-italic text-[1.375rem] font-semibold"
              style={{
                fontFamily: "Inter",
              }}
            >
              Support
            </span>
          </li>
        </ul>
        {/* signup button */}
        <span
          className="whitespace-nowrap bg-[rgba(30,30,30,1.00)] rounded text-white not-italic text-xl font-semibold py-3 px-10"
          style={{
            fontFamily: "Inter",
          }}
        >
          Sign Up
        </span>
      </div>
    </div>
  );
};

export default Navbar;
