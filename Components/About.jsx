import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const MOBILE_COLLAPSED_HEIGHT = 360;
const READ_MORE_BUTTON_SPACE = 48;

const About = ({ isDarkMode, about = {}, infoCards = [], tools = [] }) => {
  const imageRef = useRef(null);
  const textRef = useRef(null);
  const [expanded, setExpanded] = useState(false);
  const [collapsedHeight, setCollapsedHeight] = useState(MOBILE_COLLAPSED_HEIGHT);
  const [isOverflowing, setIsOverflowing] = useState(true);

  // Collapse the text to the height of the photo (desktop) so "Read more"
  // appears exactly where the image ends.
  useEffect(() => {
    const measure = () => {
      const imageHeight = imageRef.current?.offsetHeight ?? 0;
      const isDesktop = window.innerWidth >= 1024;
      const height =
        isDesktop && imageHeight > 0
          ? Math.max(imageHeight - READ_MORE_BUTTON_SPACE, 200)
          : MOBILE_COLLAPSED_HEIGHT;
      setCollapsedHeight(height);
      setIsOverflowing((textRef.current?.scrollHeight ?? 0) > height + 8);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (imageRef.current) observer.observe(imageRef.current);
    if (textRef.current) observer.observe(textRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      id="about"
      className="w-full px-[12%] py-10 mt-25 scroll-mt-30"
    >
      <motion.h4
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-center mb-2 text-lg font-Ovo"
      >
        Introduction
      </motion.h4>

      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center text-5xl font-Ovo"
      >
        About Me
      </motion.h2>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="flex w-full flex-col lg:grid lg:grid-cols-2 lg:gap-20 my-8"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          ref={imageRef}
          className="w-full rounded-3xl max-w-none mb-6 lg:mb-0 lg:self-start mt-5"
        >
          {about.image && (
            <Image
              src={about.image}
              alt="Aciful Islam Khan"
              width={800}
              height={800}
              className="w-full h-auto rounded-3xl"
            />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex-1"
        >
          <div className="mb-10 max-w-4xl font-Ovo text-left sm:text-justify">
            <div className="relative">
              <div
                ref={textRef}
                id="about-text"
                className="space-y-4 overflow-hidden transition-[max-height] duration-500"
                style={{
                  maxHeight:
                    expanded || !isOverflowing ? "none" : `${collapsedHeight}px`,
                }}
              >
              {(about.paragraphs || []).map((text, i) => (
                <p key={i}>{text}</p>
              ))}
              </div>
              {!expanded && isOverflowing && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent dark:from-darkTheme"
                />
              )}
            </div>
            {isOverflowing && (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                aria-controls="about-text"
                className="mt-3 text-sm font-medium underline underline-offset-4 cursor-pointer hover:text-darkHover dark:hover:text-purple-300"
              >
                {expanded ? "Read less" : "Read more"}
              </button>
            )}
          </div>
        </motion.div>
      </motion.div>

      {/* New Div for Info List and Tools */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full my-8"
      >
        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-full"
        >
          {infoCards.map(
            (
              { icon, iconDark, title, description, more_description },
              index,
            ) => (
              <motion.li
                whileHover={{ scale: 1.05 }}
                className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-lightHover
            hover:-translate-y-1 duration-500 hover:shadow-black dark:border-white dark:hover:shadow-white dark:hover:bg-darkHover/50 "
                key={index}
              >
                {(isDarkMode ? iconDark || icon : icon) && (
                  <Image
                    src={isDarkMode ? iconDark || icon : icon}
                    alt=""
                    width={28}
                    height={28}
                    className="w-7 h-auto mt-3"
                  />
                )}
                <h3 className="my-4 font-semibold text-gray-700 dark:text-white">
                  {title}
                </h3>
                <p className="text-gray-600 text-sm dark:text-white/80">
                  {description}
                </p>
                <p className="text-gray-600 text-sm dark:text-white/80 mt-2">
                  {more_description}
                </p>
              </motion.li>
            ),
          )}
        </motion.ul>

        <motion.h4
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.3 }}
          className="my-4 text-gray-700 font-Ovo dark:text-white/80"
        >
          Tools I Use
        </motion.h4>

        <motion.ul
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="w-full flex flex-wrap items-center gap-3 sm:gap-5"
        >
          {tools.map((tool, index) => (
            <motion.li
              whileHover={{ scale: 1.1 }}
              className="flex items-center justify-center w-12 sm:w-14 aspect-square border
          border-gray-400 rounded-lg cursor-pointer hover:-translate-y-1 duration-500 "
              key={index}
            >
              {tool.icon && <Image src={tool.icon} alt={tool.name || "Tool"} title={tool.name} width={28} height={28} className="w-5 sm:w-7 h-auto" />}
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </motion.div>
  );
};

export default About;
