export function pointAt(index: number, phase: number, rotation: number) {
  const column = index % 36;
  const row = Math.floor(index / 36);
  const u = (column / 35) * Math.PI * 2;
  const v = (row / 21) * Math.PI * 2;
  const radius = 116 + 48 * Math.cos(v);
  const structured = [
    radius * Math.cos(u),
    48 * Math.sin(v),
    radius * Math.sin(u),
  ];
  const raw = [
    Math.sin(index * 12.9898) * 176,
    Math.cos(index * 7.231) * 146,
    Math.sin(index * 4.827) * 140,
  ];
  const x = raw[0] * (1 - phase) + structured[0] * phase;
  const y = raw[1] * (1 - phase) + structured[1] * phase;
  const z = raw[2] * (1 - phase) + structured[2] * phase;
  const tilt = 0.68;
  const rx = x * Math.cos(rotation) - z * Math.sin(rotation);
  const rz = x * Math.sin(rotation) + z * Math.cos(rotation);
  const ry = y * Math.cos(tilt) - rz * Math.sin(tilt);
  const depth = y * Math.sin(tilt) + rz * Math.cos(tilt);
  const perspective = 580 / (580 - depth);
  return {
    x: 240 + rx * perspective,
    y: 220 + ry * perspective,
    r: 1.05 + (depth + 180) / 200,
    opacity: 0.2 + (depth + 180) / 440,
  };
}
