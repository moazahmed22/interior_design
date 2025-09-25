import React from "react";
import Navbar from "../Componenets/Navbar/Navbar";
import HeroSection from "../Componenets/HeroSection/HeroSection";
import Footer from "../Componenets/Footer/Footer";
const Interiordesign = () => {
  return (
    <>
      <div className="bg-white w-full">
        {/* navbar */}
        <Navbar />

        <div className="container mx-auto overflow-hidden">
          {/* interior design hero section */}
          <HeroSection />
          {/* interior design service section */}
          <div className="mt-40">
            {/* title */}
            <div className="flex items-center gap-5 mb-20">
              <img src="assets/images/line_1.svg" alt="Line_1" />
              <h2 className=" text-[rgba(30,30,30,1.00)] not-italic text-[3.625rem] font-semibold">
                Our Services
              </h2>
            </div>

            <div className="grid grid-cols1 md:grid-cols-3 gap-5">
              {/* lighting design */}
              <div className="flex justify-start text-left items-start gap-5">
                <img
                  src="assets/images/lighting_design_icon.png"
                  className="h-[4.375rem] w-[4.5rem]"
                />
                <div className="flex flex-col gap-5 text-content-container">
                  <span className="text-[rgba(30,30,30,1.00)] not-italic text-3xl font-semibold">
                    Lighting Design
                  </span>
                  <span className="text-[rgba(83,83,83,1.00)] not-italic text-xl font-medium leading-[165.20%]">
                    Achieve the perfect balance of ambient, task, and accent
                    lighting for a functional atmosphere
                  </span>
                </div>
              </div>
              {/* outdoor design */}
              <div className="flex justify-start text-left items-start gap-5">
                <img
                  src="assets/images/outdoor_design_icon.png"
                  className="h-[4.375rem] w-[4.5rem]"
                />

                <div className="flex flex-col gap-5 text-content-container">
                  <span className=" text-[rgba(30,30,30,1.00)] not-italic text-3xl font-semibold">
                    Outdoor Design{" "}
                  </span>
                  <span className="text-[rgba(83,83,83,1.00)] not-italic text-xl font-medium leading-[165.20%]">
                    Celebrate the changing seasons with our seasonal outdoor
                    decor services
                  </span>
                </div>
              </div>

              {/* interior design */}
              <div className="flex justify-start text-left items-start gap-5">
                <img
                  src="assets/images/interior_design_icon.png"
                  className="h-[4.375rem] w-[4.5rem]"
                />
                <div className="flex flex-col gap-5 text-content-container">
                  <span className=" text-[rgba(30,30,30,1.00)] not-italic text-3xl font-semibold">
                    Interior Design
                  </span>
                  <span className="text-[rgba(83,83,83,1.00)] not-italic text-xl font-medium leading-[165.20%]">
                    From concept to completion, we oversee every detail to bring
                    your vision to life efficiently
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* sections */}
          {/* section #1 */}
          <div className="grid grid-cols-1 mb-40 md:grid-cols-2 gap-20 mt-11">
            <img src="assets/images/mask_group.svg" alt="Mask_group" />
            <div className="content">
              {/* title */}
              <h3 className="text-[rgba(30,30,30,1.00)] not-italic text-[3.625rem] mb-12 font-semibold">
                Designing Your Dream With Brilliance
              </h3>
              {/* details */}
              <p className="text-[rgba(83,83,83,1.00)] not-italic text-2xl font-medium leading-[165.20%] mb-20">
                Elevate your spaces with bespoke interior designs that reflect
                your unique style and aspirations, crafted with precision and
                brilliance for an unforgettable living experience
              </p>
              {/* actions */}
              <div className="flex justify-between pb-5 mb-10 border-b-2">
                <p className=" text-[rgba(30,30,30,1.00)] not-italic text-2xl font-semibold leading-[165.20%]">
                  Living Room Interior Design
                </p>
                <img src="assets/images/group_7.svg" alt="Group_7" />
              </div>
              <div className="flex justify-between pb-5 mb-10 border-b-2">
                <p className=" text-[rgba(30,30,30,1.00)] not-italic text-2xl font-semibold leading-[165.20%]">
                  Commercial Office Room Interior Design{" "}
                </p>
                <img src="assets/images/group_7.svg" alt="Group_7" />
              </div>

              {/* learn more button */}
              <div className="bg-[rgba(30,30,30,1.00)] rounded px-16 py-6 w-fit">
                <span className=" text-white not-italic text-2xl font-semibold">
                  Learn More
                </span>
              </div>
            </div>
          </div>
          {/* section #2 */}
          <div className="grid grid-cols-1 mb-10 md:grid-cols-2 gap-20">
            <div className="content">
              {/* title */}
              <h3 className="text-[rgba(30,30,30,1.00)] not-italic text-[3.625rem] mb-12 font-semibold">
                Designing Your Dream in Three Simple Steps{" "}
              </h3>
              {/* details */}
              <div className="flex flex-col px-10">
                {/* items */}
                <div className="flex items-start min-h-44 relative border-s-2 border-slate-400">
                  <div
                    className={`icon-container bg-black min-w-14 h-14 flex items-center justify-center rounded-full -translate-x-[50%] border-[10px] border-white`}
                  >
                    <img
                      src="assets/images/mask_group_1.svg"
                      alt=""
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="text-content">
                    <h3 className="capitalize">start project</h3>
                    <p className="details">
                      Embark on your design adventure by initiating your
                      project. <br /> Share your vision and set the stage for a
                      bespoke design experience
                    </p>
                  </div>
                </div>

                <div className="flex items-start min-h-44 relative border-s-2 border-slate-400">
                  <div
                    className={`icon-container bg-black min-w-14 h-14 flex items-center justify-center rounded-full -translate-x-[50%] border-[10px] border-white`}
                  >
                    <img
                      src="assets/images/mask_group_2.svg"
                      alt=""
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="text-content">
                    <h3 className="capitalize">craft</h3>
                    <p className="details">
                      Collaborate closely to achieve design excellence refining
                      your vision and crafting brilliance into every aspect of
                      your space
                    </p>
                  </div>
                </div>

                <div className="flex items-start min-h-44">
                  <div className="icon-container bg-black min-w-14 h-14 flex items-center justify-center rounded-full -translate-x-[50%] border-[10px] border-white">
                    <img
                      src="assets/images/mask_group_3.svg"
                      alt=""
                      className="w-6 h-6"
                    />
                  </div>
                  <div className="text-content">
                    <h3 className="capitalize">Execute</h3>
                    <p className="details">
                      Witness your vision becoming a reality as we execute the
                      design plan with precision. Celebrate the joy of your
                      newly transformed space
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <img src="assets/images/mask_group_4.svg" alt="Mask_group" />
          </div>
          {/* section #3 */}
          <div className="mb-10">
            <div className="mask-group pt-64 relative">
              <div className="absolute top-0 z-[0]">
                <img src="assets/images/mask_group_5.svg" alt="Mask_group" />
                <div className="flex gap-5">
                  <div className="w-14 mt-5 h-14 bg-slate-400">
                    <img src="assets/images/left_arrow.svg" alt="" />
                  </div>
                  <div className="w-14 mt-5 h-14 bg-slate-400">
                    <img src="assets/images/right_arrow.svg" alt="" />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 relative md:ms-72">
                {" "}
                <div className="flex flex-col gap-5 justify-start text-white border-4 border-white bg-[#1f1f1f] p-8 pb-20">
                  <p className="text-[clamp(2.25rem,6.8vw,9.375rem)] font-medium">
                    “
                  </p>
                  <p className="text-2xl font-medium mb-10">
                    Working with your design team was an absolute pleasure. The
                    attention to detail and creativity exceeded my expectations.
                    Thank you for making my home beautiful!
                  </p>
                  <div className="flex items-center gap-5 profile">
                    <img src="assets/images/mask_group_6.svg" alt="" />
                    <div className="profile-details flex flex-col">
                      <p className="capitalize text-xl font-semibold">
                        Sophie Carter
                      </p>
                      <p className="capitalize text-base font-medium text-[#929292]">
                        New York, USA
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-5 justify-start text-white border-4 border-white bg-[#1f1f1f] p-8 pb-20">
                  <p className="text-[clamp(2.25rem,6.8vw,9.375rem)] font-medium">
                    “
                  </p>
                  <p className="text-2xl font-medium mb-10">
                    Exceptional service! From the initial consultation to the
                    final reveal, your team demonstrated professionalism and a
                    keen eye for design. Highly recommend!
                  </p>
                  <div className="flex items-center gap-5 profile">
                    <img src="assets/images/mask_group_7.svg" alt="" />
                    <div className="profile-details flex flex-col">
                      <p className="capitalize text-xl font-semibold">
                        James Bennett
                      </p>
                      <p className="capitalize text-base font-medium text-[#929292]">
                        Toronto, Canada{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* news letter */}
        <div className="container mx-auto mt-20 relative translate-y-8 z-20">
          <div className="flex flex-col gap-5 justify-center text-center">
            <span className="text-[rgba(30,30,30,1.00)] not-italic text-6xl font-semibold">
              Subscribe to Our Newsletter for Design Insights
            </span>
            <span className="text-[rgba(83,83,83,1.00)] not-italic text-2xl font-medium leading-[165.20%]">
              Be the first to discover trends, inspirations, and special offers
              as we bring the world of design directly to your inbox
            </span>
            <div className="rounded shadow-md grid grid-cols-1 md:grid-cols-5 gap-5 md:gap-0 px-3 py-3 bg-white">
              <div className="text-content flex items-center ms-10 md:col-span-4">
                <img
                  src="assets/images/vector_9.svg"
                  alt="Vector"
                  className="me-5"
                />
                <span className=" text-[rgba(140,140,140,1.00)] not-italic text-2xl font-medium">
                  Enter your email address
                </span>
              </div>
              <span className="bg-[rgba(30,30,30,1.00)] py-7 self-stretch text-white not-italic text-2xl font-semibold rounded">
                Subscribe
              </span>
            </div>
          </div>
        </div>

        {/* footer */}
        <Footer />
      </div>
    </>
  );
};
export default Interiordesign;
