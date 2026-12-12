import { icons } from "@/ui/icons";
import Image from "next/image";
import React from "react";

const Footer = ({ isDarkMode, footer = {} }) => {
  return (
    <div className="mt-20">
      <div className="text-center">
        <Image src={icons.logo} alt="" className="w-36 mx-auto mb-2" />
        <div className="w-max flex items-center gap-2 mx-auto">
          <Image
            src={isDarkMode ? icons.mail_icon_dark : icons.mail_icon}
            alt=""
            className="w-6 "
          />
          {footer.email}
        </div>
        <a
          target="_blank"
          href={footer.facebookUrl}
          rel="noopener noreferrer"
          className="w-max flex items-center gap-2 mx-auto"
        >
          <Image
            src={isDarkMode ? icons.fb_icon_dark : icons.fb_icon}
            alt=""
            className="w-8"
          />
          {footer.displayName}
        </a>
        <a
          target="_blank"
          href={footer.instagramUrl}
          rel="noopener noreferrer"
          className="w-max flex items-center gap-2 mx-auto"
        >
          <Image
            src={isDarkMode ? icons.instra_icon_dark : icons.instra_icon}
            alt=""
            className="w-6 dark:w-13"
          />
          {footer.displayName}
        </a>
      </div>

      <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-6">
        <p>{footer.copyright}</p>
        <ul className="md:flex items-center gap-10 justify-center mt-4 sm:mt-0">
          {(footer.links || []).map((l, i) => (
            <li key={i}>
              <a target="_blank" rel="noopener noreferrer" href={l.url}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Footer;
