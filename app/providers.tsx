"use client";

import { Toaster } from "react-hot-toast";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          className: "toast-neon",
          style: {
            background: "rgba(13, 13, 26, 0.95)",
            border: "1px solid rgba(168, 85, 247, 0.4)",
            color: "#f8fafc",
            backdropFilter: "blur(20px)",
            borderRadius: "12px",
            fontSize: "13px",
            fontFamily: "'Space Grotesk', sans-serif",
          },
          success: {
            iconTheme: { primary: "#a855f7", secondary: "#f8fafc" },
            duration: 3000,
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#f8fafc" },
            duration: 5000,
          },
        }}
      />
    </>
  );
}
