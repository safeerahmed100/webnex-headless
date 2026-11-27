"use client";

import React, { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function PreviewWrapper({ getHtml }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const rawHtml = getHtml(true); 
    try {
      await navigator.clipboard.writeText(rawHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative" }}>
      <iframe 
        title="Newsletter Preview" 
        srcDoc={getHtml(false)} 
        style={{ width: "100%", height: "100%", border: "none" }}
      />
      
      {/* Mobile-only style injection via srcDoc doesn't always work perfectly in iframe, so we inject safely */}
      <div 
        className="hidden" 
        dangerouslySetInnerHTML={{ __html: getHtml(false) }} 
        style={{ width: "100%", height: "100%" }}
      />
      <button
        onClick={handleCopy}
        style={{
          position: "fixed",
          bottom: "90px",
          right: "30px",
          zIndex: 99999,
          backgroundColor: copied ? "#059669" : "#2563eb",
          color: "#ffffff",
          padding: "16px 24px",
          borderRadius: "50px",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.4)",
          border: "0",
          cursor: "pointer",
          fontWeight: "bold",
          textTransform: "uppercase",
          fontSize: "13px",
          letterSpacing: "0.05em",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          transition: "all 0.2s ease",
          fontFamily: "system-ui, -apple-system, sans-serif"
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.transform = "scale(1.05)";
          e.currentTarget.style.backgroundColor = copied ? "#047857" : "#1d4ed8";
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.backgroundColor = copied ? "#059669" : "#2563eb";
        }}
      >
        {copied ? (
          <>
            <Check size={16} />
            Copied Email HTML!
          </>
        ) : (
          <>
            <Copy size={16} />
            Copy Email HTML
          </>
        )}
      </button>
    </div>
  );
}
