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

  // Section links (href="#about" etc.) scroll to the section without putting
  // the "#about" into the address bar. Old links that arrive with a hash still
  // open at that section, then the hash is removed from the URL.
  useEffect(() => {
    const smooth = () =>
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    const scrollTo = (id, behavior) => {
      const target = id && document.getElementById(id);
      if (!target) return false;
      target.scrollIntoView({ behavior, block: "start" });
      return true;
    };
    const cleanUrl = () =>
      history.replaceState(history.state, "", window.location.pathname + window.location.search);

    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = decodeURIComponent(link.getAttribute("href").slice(1));
      if (!scrollTo(id, smooth())) return;
      e.preventDefault();
      if (window.location.hash) cleanUrl();
    };

    if (window.location.hash) {
      scrollTo(decodeURIComponent(window.location.hash.slice(1)), "auto");
      cleanUrl();
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const intro = content.sectionText || {};

  return (
    <main>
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
    </main>
  );
}
