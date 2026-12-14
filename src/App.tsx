import NavigationBar from "./components/NavigationBar/NavigationBar"

import { useState } from "react";
import AboutMe from "./components/AboutMe/AboutMe";
import Projects from "./components/Projects/Projects";
import Publications from "./components/Publications/Publications";
import Connect from "./components/Connect/Connect";

export function App() {
  const [page, setPage] = useState("about-me");

  function RenderPage() {
    if (page === "about-me") return <AboutMe />
    if (page == "projects") return <Projects />
    if (page == "publications") return <Publications />
    if (page == "connect") return <Connect />
  }

  return (
    <div className="w-full">
      <NavigationBar setPage={setPage}/>
      <RenderPage />
    </div>
  )
}

export default App
