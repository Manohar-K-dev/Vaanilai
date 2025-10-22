import React from "react";

const Footer = () => {
  return (
    <div className="flex items-center justify-center gap-2 md:fixed md:left-1/3 md:bottom-6">
      Designed by{" "}
      <a
        title="LinkedIn"
        target="_blank"
        href="https://www.linkedin.com/in/manohar--k"
        className="text-primary"
      >
        K MANOHAR
      </a>
    </div>
  );
};

export default Footer;
