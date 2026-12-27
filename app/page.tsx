import SiteHeader from "./components/siteHeader";
import Profile from "./components/profile";
import Thesis from "./components/thesis";
import Projects from "./components/projects";
import Background from "./components/background";
import Skills from "./components/skills";
import ContactMe from "./components/contactMe";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="button fixed top-2 left-2 z-[60] -translate-y-20 button-run focus:translate-y-0"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Profile />
        <Thesis />
        <Projects />
        <Background />
        <Skills />
        <ContactMe />
      </main>
    </>
  );
}
