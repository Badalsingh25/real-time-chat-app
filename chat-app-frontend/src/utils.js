export const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

// The same text always gets the same colour
export const colorFor = (text) => {
  let hash = 0;
  for (const letter of text) hash = (hash * 31 + letter.charCodeAt(0)) % 360;
  return `hsl(${hash} 60% 48%)`;
};

// Joins two message lists without duplicates, oldest first
export function mergeMessages(current, incoming) {
  const byId = new Map([...current, ...incoming].map((m) => [m.id, m]));
  return [...byId.values()].sort((a, b) => a.id - b.id);
}
