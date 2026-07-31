import React from "react";

export function About({ title = "О платформе Jobyte", subtitle = "AI HR-Tech Aggregator & IT Job Platform" }) {
  return (
    <section className="about-section" style={{ padding: "80px 24px", textAlign: "center", background: "#0b0f19", color: "#fff" }}>
      <div style={{ maxWidth: "800px", margin: "0 auto" }}>
        <span style={{ padding: "4px 12px", background: "rgba(99,102,241,0.2)", color: "#818cf8", borderRadius: "20px", fontSize: "14px" }}>
          Webflow DevLink Component
        </span>
        <h2 style={{ fontSize: "36px", marginTop: "16px", marginBottom: "16px" }}>{title}</h2>
        <p style={{ color: "#9ca3af", fontSize: "18px", lineHeight: "1.6" }}>{subtitle}</p>
      </div>
    </section>
  );
}
