import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { LangProvider } from "./i18n.jsx";
import About from "./pages/About.jsx";
import { Blog, Post, Tag } from "./pages/Blog.jsx";
import Home from "./pages/Home.jsx";
import NotFound from "./pages/NotFound.jsx";
import Projects from "./pages/Projects.jsx";
import { Member, Team } from "./pages/Team.jsx";
import "bootstrap/js/dist/collapse";
import "katex/dist/katex.min.css";
import "./styles/main.scss";

// Old links used the hash router (/#/blog/x): move them to the real path
if (location.protocol !== "file:" && location.hash.startsWith("#/")) {
  history.replaceState(null, "", location.hash.slice(1));
}
// The single-file build (npm run build:html) opens from disk, where only hash routing works
const Router = location.protocol === "file:" ? HashRouter : BrowserRouter;

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <LangProvider>
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<Post />} />
          <Route path="blog/tags/:tag" element={<Tag />} />
          <Route path="projects" element={<Projects />} />
          <Route path="team" element={<Team />} />
          <Route path="team/:id" element={<Member />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
    </LangProvider>
  </StrictMode>,
);
