import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function GalleryWidget() {
  const [images, setImages] = useState([
    "/sample-1.jpg",
    "/sample-1.jpg",
    "/sample-1.jpg"
  ]);
  const stripRef = useRef(null);

  function onAdd(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImages((s) => [...s, url]);
  }

  function scrollBy(amount) {
    if (!stripRef.current) return;
    stripRef.current.scrollBy({ left: amount, behavior: "smooth" });
  }

  return (
    <div className="card">
      <div className="gallery-header">
        <div className="button pill">Gallery</div>

        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <label className="button" style={{ cursor: "pointer" }}>
            + ADD IMAGE
            <input type="file" accept="image/*" onChange={onAdd} style={{ display: "none" }} />
          </label>

          <button className="round-btn" onClick={() => scrollBy(-240)} aria-label="scroll left">
            &lt;
          </button>
          <button className="round-btn" onClick={() => scrollBy(240)} aria-label="scroll right">
            &gt;
          </button>
        </div>
      </div>

      <div className="gallery-strip" ref={stripRef}>
        {images.map((src, idx) => (
          <motion.div
            className="gallery-image"
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, delay: idx * 0.03 }}
          >
            <img src={src} alt={`gallery-${idx}`} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
