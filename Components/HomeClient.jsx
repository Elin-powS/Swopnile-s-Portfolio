"use client";
import Navbar from "@/Components/Navbar";
import Header from "@/Components/Header";
import About from "@/Components/About";
import Education from "@/Components/Education";
import Projects from "@/Components/Projects";
import Publications from "@/Components/Publications";
import Achievements from "@/Components/Achievements";
import Experiences from "@/Components/Experiences";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";

import { useState, useEffect } from "react";

export default function HomeClient({ content }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      setIsDarkMode(true);
    } else {
      setIsDarkMode(false);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "";
    }
  }, [isDarkMode]);

  const intro = content.sectionText || {};

  return (
    <>
      <Navbar isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
      <Header isDarkMode={isDarkMode} header={content.header} />
      <About
        isDarkMode={isDarkMode}
        about={content.about}
        infoCards={content.infoCards}
        tools={content.tools}
      />
      <Education isDarkMode={isDarkMode} education={content.education} intro={intro.education} />
      <Projects
        isDarkMode={isDarkMode}
        companyProjects={content.companyProjects}
        personalProjects={content.personalProjects}
        intro={intro.projects}
      />
      <Publications
        isDarkMode={isDarkMode}
        publications={content.publications}
        intro={intro.publications}
      />
      <Achievements
        isDarkMode={isDarkMode}
        achievements={content.achievements}
        intro={intro.achievements}
      />
      <Experiences
        isDarkMode={isDarkMode}
        experiences={content.experiences}
        intro={intro.experiences}
      />
      <Contact isDarkMode={isDarkMode} />
      <Footer isDarkMode={isDarkMode} footer={content.footer} />
    </>
  );
}
