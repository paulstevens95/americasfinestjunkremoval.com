const paths = {
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  text: "M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5",
  book: "M4 6h16v14H4zM8 3v5M16 3v5M4 11h16",
  menu: "M4 6h16M4 12h16M4 18h16",
  arrow: "M9 5l7 7-7 7",
  down: "M6 9l6 6 6-6",
};

export function Icon({ name, size = 22 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
