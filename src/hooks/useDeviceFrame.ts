import { useState, useEffect } from "react";
import type { Device } from "../data/devices";

const FRAME_BORDER_PX = 20; // total border thickness (top+bottom)

export function useDeviceFrame(device: Device) {
  const computeInitialScale = () => {
    const availableHeight = window.innerHeight * 0.85;
    const frameHeight = device.viewport.height + FRAME_BORDER_PX;
    const raw = (availableHeight / frameHeight) * 100;
    // clamp to [50, 150] in steps of 5
    return Math.max(50, Math.min(150, Math.round(raw / 5) * 5));
  };

  const [scale, setScale] = useState<number>(computeInitialScale);

  // Recompute auto-scale when device changes
  useEffect(() => {
    setScale(computeInitialScale());
  }, [device.id]);

  // Scaled dimensions (what the wrapper div needs to be)
  const scaledWidth = (device.viewport.width + FRAME_BORDER_PX) * (scale / 100);
  const scaledHeight = (device.viewport.height + FRAME_BORDER_PX) * (scale / 100);

  return { scale, setScale, scaledWidth, scaledHeight, FRAME_BORDER_PX };
}
