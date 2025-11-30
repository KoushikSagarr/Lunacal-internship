import React, { useState } from "react";
import { motion } from "framer-motion";

export default function AboutWidget() {
  const tabs = ["About Me", "Experiences", "Recommended"];
  const [active, setActive] = useState(0);

  const content = [
    `Hello! I’m Dave. I’ve been working at this company for 3 years now.\n\nI was born and raised in Albany, NY and have been living in Santa Carla for the past 10 years with my wife and two daughters.`,
    `Experience:\n- Acme Co (2019-2021): Sales\n- Beta Inc (2021-2023): Account Management\n- Current role: Senior Rep`,
    `Recommended:\nCourses: UX basics, React fundamentals, Git & CI/CD.`
  ];

  return (
    <div className="card">
      <div className="tabs" role="tablist" aria-label="About tabs">
        {tabs.map((t, i) => (
          <button
            key={t}
            role="tab"
            aria-selected={active === i}
            className={`tab ${active === i ? "active" : ""}`}
            onClick={() => setActive(i)}
          >
            {t}
          </button>
        ))}
      </div>

      <motion.div
        key={active}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="scroll-area"
      >
        <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit" }}>
          {content[active]}
        </pre>
      </motion.div>
    </div>
  );
}
