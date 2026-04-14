import { useRef, useState, useCallback } from "react";
import html2canvas from "html2canvas";
import type { Device } from "../data/devices";
import { useDeviceFrame } from "../hooks/useDeviceFrame";
import FrameBlockedUI from "./FrameBlockedUI";

interface Props {
  device: Device;
  url: string;
  onBack: () => void;
}

export default function DeviceFrame({ device, url, onBack }: Props) {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scale, setScale, scaledWidth, scaledHeight } = useDeviceFrame(device);
  const [isBlocked, setIsBlocked] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [copying, setCopying] = useState(false);

  const handleIframeLoad = useCallback(() => {
    setIsLoading(false);
    // Try to detect X-Frame-Options block: if contentWindow.location throws, it's blocked
    // (same-origin restriction means cross-origin blocked iframes don't throw on load,
    //  but the content will be blank. We rely on onerror for true block detection.)
    setIsBlocked(false);
  }, []);

  const handleIframeError = useCallback(() => {
    setIsLoading(false);
    setIsBlocked(true);
  }, []);

  const handleScreenshot = async () => {
    if (!frameRef.current) return;
    try {
      const canvas = await html2canvas(frameRef.current, {
        scale: device.dpr,
        useCORS: true,
        allowTaint: true,
        logging: false,
      });
      const link = document.createElement("a");
      link.download = `${device.id}-preview-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Screenshot failed:", err);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopying(true);
      setTimeout(() => setCopying(false), 1500);
    } catch {
      // fallback: silently ignore
    }
  };

  const { frameStyle, viewport } = device;
  const br = frameStyle.borderRadius;

  return (
    <div
      className="flex flex-col items-center min-h-screen"
      style={{ background: "#111827" }}
    >
      {/* Top bar */}
      <div className="w-full flex items-center justify-between px-6 py-4 gap-4" style={{ maxWidth: 900 }}>
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-300 hover:text-white text-sm font-medium transition-colors"
        >
          ← חזור
        </button>

        <div className="flex items-center gap-2 text-gray-400 text-sm">
          <span className="text-white font-semibold">{device.name}</span>
          <span>·</span>
          <span>{viewport.width}×{viewport.height}</span>
          <span>·</span>
          <span>{device.os}</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Scale slider */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-xs">{scale}%</span>
            <input
              type="range"
              min={50}
              max={150}
              step={5}
              value={scale}
              onChange={(e) => setScale(Number(e.target.value))}
              className="w-24 accent-blue-500"
            />
          </div>

          <button
            onClick={handleCopyLink}
            title="Copy shareable link"
            className="px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-600 text-gray-300 hover:text-white hover:border-gray-400 transition-colors"
          >
            {copying ? "✓ הועתק" : "🔗 שתף"}
          </button>

          <button
            onClick={handleScreenshot}
            title="Screenshot"
            className="px-3 py-1.5 rounded-lg text-xs font-medium text-white transition-opacity hover:opacity-80"
            style={{ background: "#1A56DB" }}
          >
            📷 Screenshot
          </button>
        </div>
      </div>

      {/* Device frame */}
      <div
        className="flex-1 flex items-start justify-center py-6"
        style={{ overflow: "auto", width: "100%" }}
      >
        {/* Outer wrapper sized to scaled dimensions so scroll works */}
        <div style={{ width: scaledWidth, height: scaledHeight, flexShrink: 0 }}>
          {/* Scale transform origin top-center */}
          <div
            ref={frameRef}
            style={{
              transformOrigin: "top center",
              transform: `scale(${scale / 100})`,
              display: "inline-block",
            }}
          >
            {/* The actual device frame */}
            <div
              className={`device-frame ${frameStyle.cssClass}`}
              style={{ borderRadius: br + frameStyle.cssClass === "frame-iphone" ? 8 : 4 }}
            >
              <div
                className="device-frame-inner"
                style={{
                  width: viewport.width,
                  height: viewport.height,
                  borderRadius: br,
                  position: "relative",
                }}
              >
                {/* Notch / Dynamic Island / Punch-hole */}
                {frameStyle.notch === "dynamic-island" && (
                  <div className="device-island device-island-pill" />
                )}
                {frameStyle.notch === "notch" && (
                  <div className="device-island device-island-notch" />
                )}
                {frameStyle.notch === "punch-hole" && (
                  <div
                    className="device-island device-island-punch"
                    style={{ top: 14, left: "50%", transform: "translateX(-50%)" }}
                  />
                )}

                {/* Loading state */}
                {isLoading && !isBlocked && (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: "#111", zIndex: 5, borderRadius: br }}
                  >
                    <div className="text-gray-400 text-sm">טוען...</div>
                  </div>
                )}

                {/* Blocked UI */}
                {isBlocked ? (
                  <FrameBlockedUI url={url} width={viewport.width} height={viewport.height} />
                ) : (
                  <iframe
                    src={url}
                    width={viewport.width}
                    height={viewport.height}
                    style={{
                      border: "none",
                      display: "block",
                      borderRadius: br,
                    }}
                    onLoad={handleIframeLoad}
                    onError={handleIframeError}
                    title={`${device.name} preview`}
                    sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                  />
                )}

                {/* Home indicator */}
                {frameStyle.homeIndicator && <div className="device-home-indicator" />}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom label */}
      <div className="pb-6 text-gray-500 text-xs text-center">
        {device.name} · {viewport.width}×{viewport.height} · DPR {device.dpr} · {device.os}
      </div>
    </div>
  );
}
