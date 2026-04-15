import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import Home from "./app/home";
import "./index.css";
import { Slider } from "./components/slider";
// import About from "./app/about";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <Home /> */}
    <Slider></Slider>
  </StrictMode>,
);
