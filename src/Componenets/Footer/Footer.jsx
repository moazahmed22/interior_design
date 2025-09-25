import React from "react";

const Footer = () => {
  return (
    <>
      <footer className="relative py-40 bg-[#1f1f1f] z-10">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-0">
          {/* identity */}
          <div className="md:col-span-2 flex flex-col gap-10 z-0">
            <div className="flex min-w-[182px]">
              <div className="relative left-1 flex justify-center items-center">
                {" "}
                <img
                  id="_161_3217__Vector"
                  src="assets/images/vector_7.svg"
                  alt="Vector"
                  className="absolute"
                />
                <img
                  id="_161_3218__Vector"
                  src="assets/images/vector_8.svg"
                  alt="Vector"
                  className="transform"
                />
              </div>
              <img
                id="_161_3216__Vector"
                src="assets/images/vector_6.svg"
                alt="Vector"
                className=""
              />
            </div>
            <span className="text-[rgba(209,209,209,1.00)] not-italic text-xl font-medium leading-[150.67%] w-80">
              VivaDecor your premier destination for luxury and modern interior
              design
            </span>
            <div className="socials flex gap-5">
              <div className="facebook flex justify-center items-center">
                <img src="assets/images/facebook.svg" alt="" />
              </div>
              <div className="twitter flex justify-center items-center">
                <img src="assets/images/x.svg" alt="" />
              </div>
              <div className="instagram flex justify-center items-center">
                <img src="assets/images/instagram.png" alt="" />
              </div>
              <div className="linkedin flex justify-center items-center">
                <img src="assets/images/Linkdin.png" alt="" />
              </div>
            </div>
          </div>
          <div className="flex flex-col text-[#D1D1D1] gap-6">
            <span className="font-semibold text-2xl text-white">
              Our Services
            </span>
            <span className="">Interior design</span>
            <span className="">Outdoor design</span>
            <span className="">Lightning design</span>
            <span className="">Office design</span>
          </div>

          <div className="flex flex-col text-[#D1D1D1] gap-6">
            <span className="font-semibold text-2xl text-white">
              Our Services
            </span>
            <span className="">Reviews</span>
            <span className="">Careers</span>
            <span className="">Pricing</span>
            <span className="">Press inquires</span>
          </div>

          <div className="flex flex-col text-[#D1D1D1] gap-6">
            <span className="font-semibold text-2xl text-white">
              Our Services
            </span>
            <span className="">info@vivadecor.com</span>
            <span className="">
              Design Avenue Cityville, CA 90210 United States
            </span>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
