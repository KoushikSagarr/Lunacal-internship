import React from "react";
import AboutWidget from "./components/AboutWidget";
import GalleryWidget from "./components/GalleryWidget";

export default function App() {
  return (
    <div className="page-container">
      <div className="widget-stack">
        <AboutWidget />
        <GalleryWidget />
      </div>
    </div>
  );
}
