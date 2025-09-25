import React from "react";

const HeroSection = () => {
  return (
    <>
      <div id="_161_3227__Hero_section" className="mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="content flex flex-col gap-24">
            <div className="text-content-container">
              {/* heading */}
              <div id="_161_3231__Header">
                <h1
                  className="whitespace-nowrap text-[rgba(30,30,30,1.00)] not-italic text-[clamp(2.25rem,6.8vw,9.375rem)] font-medium"
                  style={{
                    fontFamily: "Inter",
                  }}
                >
                  Interior Design
                </h1>
              </div>
              {/* subheading */}
              <div
                id="_161_3232__Sub-heading"
                className="flex justify-start text-left items-start max-w-3xl"
              >
                <p
                  className="text-[rgba(83,83,83,1.00)] not-italic text-2xl font-medium leading-[175.48%]"
                  style={{
                    fontFamily: "Inter",
                  }}
                >
                  Step into a world where the art of Interior Design is
                  meticulously crafted to bring together timeless elegance and
                  cutting-edge <br />
                  modern Innovation, Allowing you to transform your living
                  spaces into the epitome of luxury and sophistication
                </p>
              </div>
            </div>
            {/* start project button */}
            <div
              id="_161_3230__Start_Project"
              className="bg-[rgba(30,30,30,1.00)] px-20 py-7 rounded w-fit mb-5"
            >
              <span
                className="whitespace-nowrap text-white not-italic text-[clamp(1.25rem,1.2vw,1.5rem)] font-semibold"
                style={{
                  fontFamily: "Inter",
                }}
              >
                Start Project
              </span>
            </div>
            {/* details */}
            <div id="_161_3233__Details" className="flex justify-between">
              {" "}
              {/* 400+ Project Complete */}
              <div id="_161_3234__400__Project_Complet">
                <div className="flex flex-col">
                  <span
                    className="text-[rgba(83,83,83,1.00)] not-italic text-[clamp(2.25rem,4.8vw,9.375rem)] font-normal"
                    style={{
                      fontFamily: "Inter",
                    }}
                  >
                    400+
                    <br />
                  </span>
                  <span
                    className="text-[rgba(83,83,83,1.00)] not-italic text-xl font-normal"
                    style={{
                      fontFamily: "Inter",
                    }}
                  >
                    Project Complete
                  </span>
                </div>
              </div>
              {/* 600+ Satisfied Clients */}
              <div id="_161_3235__600__Satisfied_Clien">
                <div className="flex flex-col">
                  <span
                    className="text-[rgba(83,83,83,1.00)] not-italic text-[clamp(2.25rem,4.8vw,9.375rem)] font-normal"
                    style={{
                      fontFamily: "Inter",
                    }}
                  >
                    600+
                    <br />
                  </span>
                  <span
                    className="text-[rgba(83,83,83,1.00)] not-italic text-xl font-normal"
                    style={{
                      fontFamily: "Inter",
                    }}
                  >
                    Satisfied Clients
                  </span>
                </div>
              </div>
              {/* 100+ Unique Styles */}
              <div id="_161_3236__100__Unique_Styles">
                <div className="flex flex-col">
                  <span
                    className="text-[rgba(83,83,83,1.00)] not-italic text-[clamp(2.25rem,4.8vw,9.375rem)] font-normal"
                    style={{
                      fontFamily: "Inter",
                    }}
                  >
                    100+
                    <br />
                  </span>
                  <span
                    className="text-[rgba(83,83,83,1.00)] not-italic text-xl font-normal"
                    style={{
                      fontFamily: "Inter",
                    }}
                  >
                    Unique Styles
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* images */}
          <div className="images-container relative flex flex-col">
            {" "}
            <img
              id="_161_3237__Image_1"
              src="assets/images/image_1.svg"
              alt="Image_1"
              className="self-end ms-auto relative -right-20 w-[500px] h-[430px] object-cover"
            />
            <div className="relative right-0">
              <div
                id="_161_3240__Rectangle_60"
                className="relative rounded h-[11.4375rem] w-[12.625rem] border-[#1e1e1eff] border-solid border-2 left-0 top-0"
              ></div>
              <div className="relative -mt-40 ms-5">
                <img
                  id="_161_3241__Image_2"
                  src="assets/images/image_2.svg"
                  alt="Image_2"
                  className="relative w-[600px] h-[400px] object-cover"
                />
                <img
                  id="_161_3244__Arrow_down"
                  src="assets/images/arrow_down.svg"
                  alt="Arrow_down"
                  className="absolute right-0 bottom-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
