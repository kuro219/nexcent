import React from "react";
import { Link } from "react-router-dom";

const Signupcomponent = ({layoutDisplay, text}) => {
  return (
    <Link
      to="/"
      className={
        `text-white text-center bg-[rgb(76,176,79)] rounded-lg px-5 py-3 ${layoutDisplay}`
      }
    > 
      {text}
    </Link>
  );
};

export default Signupcomponent;