import { useState, useEffect } from "react";
import DevicePicker from "./components/DevicePicker";
import DeviceFrame from "./components/DeviceFrame";
import { DEVICES, DEFAULT_DEVICE_ID, getDeviceById } from "./data/devices";
import type { Device } from "./data/devices";

type View = "picker" | "viewer";

const LAST_URL_KEY = "devicepreview_last_url";

function readLastUrl(): string {
  return localStorage.getItem(LAST_URL_KEY) ?? "";
}

function writeLastUrl(url: string) {
  localStorage.setItem(LAST_URL_KEY, url);
}

function buildShareUrl(deviceId: string, url: string): string {
  const params = new URLSearchParams({ device: deviceId, url });
  return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
}

export default function App() {
  const [view, setView] = useState<View>("picker");
  const [selectedDevice, setSelectedDevice] = useState<Device>(
    () => DEVICES.find((d) => d.id === DEFAULT_DEVICE_ID) ?? DEVICES[0]
  );
  const [currentUrl, setCurrentUrl] = useState<string>(readLastUrl);

  // On mount: read URL params → restore state
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const deviceParam = params.get("device");
    const urlParam = params.get("url");

    if (deviceParam && urlParam) {
      const device = getDeviceById(deviceParam);
      if (device) {
        setSelectedDevice(device);
        setCurrentUrl(urlParam);
        writeLastUrl(urlParam);
        setView("viewer");
      }
    }
  }, []);

  // Sync URL params on every device/url change
  useEffect(() => {
    if (view === "viewer" && currentUrl) {
      const newUrl = buildShareUrl(selectedDevice.id, currentUrl);
      window.history.replaceState(null, "", newUrl);
    } else {
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, [view, selectedDevice.id, currentUrl]);

  const handleLaunch = (device: Device, url: string) => {
    setSelectedDevice(device);
    setCurrentUrl(url);
    writeLastUrl(url);
    setView("viewer");
  };

  if (view === "viewer") {
    return (
      <DeviceFrame
        device={selectedDevice}
        url={currentUrl}
        onBack={() => setView("picker")}
      />
    );
  }

  return <DevicePicker onLaunch={handleLaunch} initialUrl={currentUrl} />;
}
