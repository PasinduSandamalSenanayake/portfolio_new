const icons = {
  model: {
    color: "#a5a3ff",
    path: "M5 6h.01M5 12h.01M5 18h.01M12 9h.01M12 15h.01M19 12h.01M5 6l7 3M5 12l7-3M5 12l7 3M5 18l7-3M12 9l7 3M12 15l7-3",
  },
  apps: { color: "#6db5ff", path: "M3 5h13v5M3 5v12h9M3 9h13M15 13h6v8h-6zM18 18.5h.01" },
  flow: { color: "#7fdcd8", path: "M3 12h5c4 0 3-6 7-6h5M8 12h12M8 12c4 0 3 6 7 6h5M17.5 3.5 20 6l-2.5 2.5M17.5 9.5 20 12l-2.5 2.5M17.5 15.5 20 18l-2.5 2.5" },
  field: { color: "#7bd88f", path: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.800-7 11-7 11ZM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z" },
  adjust: { color: "#6db5ff", path: "M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4" },
  phone: { color: "#72dc9b", path: "M7 3h10v18H7zM11 18h2" },
};

export type IconName = keyof typeof icons;

export default function NodeIcon({ name }: { name: IconName }) {
  const icon = icons[name];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke={icon.color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "model" && <path d={icon.path.split("M5 6l")[0]} strokeWidth="4" />}
      <path d={icon.path} strokeWidth={name === "model" ? 1.2 : undefined} />
    </svg>
  );
}
