import React, { useContext } from "react";
import { Context } from "../../main";
import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaLinkedinIn } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Footer = () => {
  const { isAuthorized } = useContext(Context);
  return (
    <footer className={isAuthorized ? "footerShow" : "footerHide"}>
      <div>&copy; All Rights Reserved By HarshitAmbwani</div>
      <div>
        <Link to={"https://github.com/harshitambwani"} target="_blank">
          <FaGithub />
        </Link>
        <Link to={"https://www.linkedin.com/in/harshit-ambwani-330b0719b/"} target="_blank">
          <FaLinkedinIn />
        </Link>
        <Link to={"https://www.instagram.com/harshit_ambwani?utm_source=qr&igsh=MWhwMHI0OTYwZjlteQ=="} target="_blank">
          <RiInstagramFill />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;