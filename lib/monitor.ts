/** Default limits from the ESP32 firmware in indoor-environment-monitor. */
export const limits = { gasWarn: 150, gasCritical: 400, tempWarn: 33, tempCritical: 36 };

export type RoomStatus = "Normal" | "Warning" | "Critical";

export function roomStatus(temperature: number, gas: number): RoomStatus {
  if (temperature >= limits.tempCritical || gas >= limits.gasCritical) return "Critical";
  if (temperature >= limits.tempWarn || gas >= limits.gasWarn) return "Warning";
  return "Normal";
}
