interface Props {
  url: string;
  width: number;
  height: number;
}

export default function FrameBlockedUI({ url, width, height }: Props) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 text-center p-6"
      style={{ width, height, background: "#1f2937", color: "#f3f4f6" }}
    >
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <p style={{ fontSize: 13, color: "#d1d5db", margin: 0, lineHeight: 1.5 }}>
        אתר זה אינו מאפשר הטמעה
        <br />
        <span style={{ fontSize: 11, color: "#9ca3af" }}>(X-Frame-Options / CSP)</span>
      </p>
      <button
        onClick={() => window.open(url, "_blank", "noopener,noreferrer")}
        style={{
          background: "#1A56DB",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          padding: "8px 16px",
          fontSize: 13,
          cursor: "pointer",
          fontWeight: 600,
        }}
      >
        פתח בחלון חדש ↗
      </button>
    </div>
  );
}
