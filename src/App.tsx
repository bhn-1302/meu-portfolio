import { Routes, Route, Navigate } from "react-router-dom";
import {Layout} from "./components/layout/Layout";
import {Home} from "./pages/Home";
import {About} from "./pages/About";
import {Projects} from "./pages/Projects";
import {Process} from "./pages/Process";
import {Contact} from "./pages/Contact";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="process" element={<Process />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
