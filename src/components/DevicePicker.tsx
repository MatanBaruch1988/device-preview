import { useState } from "react";
import { DEVICES, MANUFACTURERS, DEFAULT_DEVICE_ID, getDevicesByManufacturer } from "../data/devices";
import type { Device, Manufacturer } from "../data/devices";
import UrlInput from "./UrlInput";

interface Props {
  onLaunch: (device: Device, url: string) => void;
  initialUrl?: string;
}

const MANUFACTURER_ICONS: Record<Manufacturer, string> = {
  Apple: "🍎",
  Samsung: "🔵",
  Xiaomi: "🟠",
  Google: "🔴",
};

const MANUFACTURER_LABELS: Record<Manufacturer, string> = {
  Apple: "Apple",
  Samsung: "Samsung",
  Xiaomi: "Xiaomi",
  Google: "Google Pixel",
};

export default function DevicePicker({ onLaunch, initialUrl = "" }: Props) {
  const [activeManufacturer, setActiveManufacturer] = useState<Manufacturer>("Apple");
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(DEFAULT_DEVICE_ID);
  const [url, setUrl] = useState(initialUrl);

  const devices = getDevicesByManufacturer(activeManufacturer);
  const selectedDevice = DEVICES.find((d) => d.id === selectedDeviceId) ?? DEVICES[0];

  const handleLaunch = (submittedUrl: string) => {
    if (!submittedUrl.trim()) return;
    onLaunch(selectedDevice, submittedUrl.trim());
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#F9FAFB" }}>
      {/* Header */}
      <header className="px-8 py-5 border-b border-gray-200 bg-white">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <span className="text-2xl">📱</span>
          <h1 className="text-xl font-bold" style={{ color: "#111928" }}>
            DevicePreview
          </h1>
          <span className="text-sm text-gray-400 ml-2">כלי הצגת דוחות בחוויה מובייל</span>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-8 py-8 flex flex-col gap-8">
        {/* Manufacturer tabs */}
        <div>
          <p className="text-sm font-medium text-gray-500 mb-3">בחר יצרן</p>
          <div className="flex gap-2 flex-wrap">
            {MANUFACTURERS.map((mfr) => (
              <button
                key={mfr}
                onClick={() => {
                  setActiveManufacturer(mfr);
                  // Auto-select first device of new manufacturer
                  const first = getDevicesByManufacturer(mfr)[0];
                  if (first) setSelectedDeviceId(first.id);
                }}
                className="px-5 py-2.5 rounded-xl font-medium text-sm transition-all"
                style={
                  activeManufacturer === mfr
                    ? { background: "#1A56DB", color: "#fff", boxShadow: "0 2px 8px rgba(26,86,219,0.3)" }
                    : { background: "#fff", color: "#374151", border: "1.5px solid #e5e7eb" }
                }
              >
                {MANUFACTURER_ICONS[mfr]} {MANUFACTURER_LABELS[mfr]}
              </button>
            ))}
          </div>
        </div>

        {/* Device cards */}
        <div>
          <p className="text-sm font-medium text-gray-500 mb-3">בחר מכשיר</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {devices.map((device) => {
              const isSelected = device.id === selectedDeviceId;
              return (
                <button
                  key={device.id}
                  onClick={() => setSelectedDeviceId(device.id)}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white transition-all text-center"
                  style={
                    isSelected
                      ? {
                          border: "2px solid #1A56DB",
                          boxShadow: "0 0 0 3px rgba(26,86,219,0.1)",
                        }
                      : { border: "1.5px solid #e5e7eb" }
                  }
                >
                  {/* Phone silhouette */}
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: 36,
                      height: 60,
                      background: isSelected ? "#1A56DB" : "#e5e7eb",
                      borderRadius: device.frameStyle.borderRadius / 4,
                      transition: "background 0.15s",
                    }}
                  >
                    <div
                      style={{
                        width: 24,
                        height: 42,
                        background: isSelected ? "rgba(255,255,255,0.3)" : "#9ca3af",
                        borderRadius: device.frameStyle.borderRadius / 6,
                      }}
                    />
                  </div>
                  <div>
                    <p
                      className="text-xs font-semibold leading-tight"
                      style={{ color: isSelected ? "#1A56DB" : "#111928" }}
                    >
                      {device.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {device.viewport.width}×{device.viewport.height}
                    </p>
                    <p className="text-xs text-gray-400">{device.os}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* URL Input */}
        <div>
          <p className="text-sm font-medium text-gray-500 mb-3">הזן URL להצגה</p>
          <UrlInput value={url} onChange={setUrl} onSubmit={handleLaunch} />
        </div>
      </main>
    </div>
  );
}
