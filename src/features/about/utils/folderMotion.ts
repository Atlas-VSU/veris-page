export function folderColumns(narrow: boolean, medium: boolean) {
  return narrow ? 2 : medium ? 3 : 4;
}

export const clipClickWindow = 1200;

export function nextClipClick(previous: { count: number; time: number }, time: number) {
  return { count: time - previous.time <= clipClickWindow ? previous.count + 1 : 1, time };
}
