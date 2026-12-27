import { useSyncExternalStore } from "react";
import { folderColumns } from "../utils/folderMotion";

const narrow = "(max-width: 639px)";
const medium = "(max-width: 1023px)";

function subscribe(onChange: () => void) {
  const queries = [window.matchMedia(narrow), window.matchMedia(medium)];
  queries.forEach((query) => query.addEventListener("change", onChange));
  return () => queries.forEach((query) => query.removeEventListener("change", onChange));
}

function getColumns() {
  return folderColumns(window.matchMedia(narrow).matches, window.matchMedia(medium).matches);
}

export function useFolderColumns() {
  return useSyncExternalStore(subscribe, getColumns, () => 2);
}
