import React from "react";

export function FormatTime (createdAtMs) {
  const now = Date.now();
  const diffMs = now - Number(createdAtMs);
  const sec = Math.floor(diffMs / 1000);
  const min = Math.floor(sec / 60);
  const hr  = Math.floor(min / 60);
  const day = Math.floor(hr / 24);

  if (sec < 60) return "Now";
  if (min < 60) return `${min} min${min > 1 ? "s" : ""} ago`;
  if (hr  < 24) return `${hr} hour${hr > 1 ? "s" : ""} ago`;

  const d = new Date(Number(createdAtMs));
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

