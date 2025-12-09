import React from "react";
import Logo1 from "../../assets/Logo (1).png";
import Logo2 from "../../assets/Logo (2).png";
import Logo3 from "../../assets/Logo (3).png";
import Logo4 from "../../assets/Logo (4).png";
import Logo5 from "../../assets/Logo (5).png";
import Logo6 from "../../assets/Logo (6).png";

const PromotionComponenet = () => {
  return (
    <>
      <section className="mt-8 flex flex-col items-center ">
        <div className="text-center ">
          <h2 className="py-3 font-medium text-2xl  text-[rgb(77,77,77)]">
            Our Clients
          </h2>
          <p className=" text-[rgb(77,77,77)]">
            We have been working with some fortune 500+ Clients
          </p>
        </div>
        <div className="flex gap-x-28 mt-10  mb-2.5  max-lg:w-[50%] max-lg:gap-y-4 max-lg:flex-wrap max-lg:justify-center">
          <img
            src={Logo1}
            alt="logo"
            className="object-contain h-8 lg:w-15 max-lg:w-11"
          />
          <img
            src={Logo2}
            alt="logo"
            className="object-contain h-8 w-15 max-lg:w-11 "
          />
          <img
            src={Logo3}
            alt="logo"
            className="object-contain h-8 w-15 max-lg:w-11"
          />
          <img
            src={Logo4}
            alt="logo"
            className="object-contain h-8 w-15 max-lg:w-11"
          />
          <img
            src={Logo5}
            alt="logo"
            className="object-contain h-8 w-15 max-lg:w-11"
          />
          <img
            src={Logo6}
            alt="logo"
            className="object-contain h-8 w-15 max-lg:w-11"
          />
          <img
            src={Logo3}
            alt="logo"
            className="object-contain h-8 w-15 max-lg:w-11 "
          />
        </div>
      </section>

      
    </>
  );
};

export default PromotionComponenet;
