export function folderColumns(narrow: boolean, medium: boolean) {
  return narrow ? 2 : medium ? 3 : 4;
}

export const clipClickWindow = 1200;

export function nextClipClick(previous: { count: number; time: number }, time: number) {
  return { count: time - previous.time <= clipClickWindow ? previous.count + 1 : 1, time };
}

// Closed-form underdamped spring. Velocity is measured in units per second.
export function spring(position: number, velocity: number, time: number, frequency: number, damping: number) {
  const decay = frequency * damping;
  const oscillation = frequency * Math.sqrt(1 - damping ** 2);
  return Math.exp(-decay * time) * (
    position * Math.cos(oscillation * time) +
    (velocity + decay * position) / oscillation * Math.sin(oscillation * time)
  );
}
