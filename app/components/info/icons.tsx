/** Small line icons for the information pages. Decorative: the text beside them carries the meaning. */
const paths = {
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8h.01",
  document: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6",
  database: "M12 8c4 0 7-1.100 7-2.5S16 3 12 3 5 4.1 5 5.500 8 8 12 8zM5 5.5v13C5 19.9 8 21 12 21s7-1.100 7-2.5v-13M5 12c0 1.400 3 2.500 7 2.500s7-1.100 7-2.5",
  calculator: "M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 7h8M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01",
  sliders: "M4 7h10M18 7h2M4 17h2M10 17h10M16 4.500v5M8 14.500v5",
  cookie: "M20.900 12.500a9 9 0 1 1-9.400-9.400 4 4 0 0 0 4.500 4.900 4 4 0 0 0 4.9 4.5zM8.500 10h.01M10 15.500h.01M14.500 14h.01",
  chart: "M4 4v16h16M8 16v-4M12 16V8M16 16v-6",
  megaphone: "M3 10v4h3l8 4V6L6 10zM6 14l1.500 5h2.500l-1.200-5M17.500 9a4 4 0 0 1 0 6",
  external: "M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4",
  shield: "M12 21s7-3.400 7-9V5.500L12 3 5 5.500V12c0 5.600 7 9 7 9zM9 12l2.200 2.200L15.500 10",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7.500V12l3 2",
  share: "M6 14.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM17 8a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM17 21a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5zM8.300 11l6.400-4M8.300 13l6.400 4",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.500 20.500c1-4 4-5.500 7.500-5.500s6.500 1.500 7.500 5.500",
  globe: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  refresh: "M20 11a8 8 0 0 0-14-4.5L4 9M4 4v5h5M4 13a8 8 0 0 0 14 4.500l2-2.500M20 20v-5h-5",
  mail: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3.500 7l8.500 6 8.500-6",
  check: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.300l2.700 2.700L16 9.500",
  book: "M12 6c-2-1.600-5-2-8-1.500v13c3-.5 6-.1 8 1.500 2-1.600 5-2 8-1.500v-13c-3-.5-6-.1-8 1.500zM12 6v13",
  scale: "M12 4v16M7 20h10M5 7h14M5 7l-2.500 6a2.800 2.800 0 0 0 5 0zM19 7l-2.500 6a2.800 2.800 0 0 0 5 0z",
  alert: "M12 4l9 16H3zM12 10v4.500M12 17.500h.01",
  copyright: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9.500a4 4 0 1 0 0 5",
  link: "M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.500 1.500M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.500-1.500",
  eye: "M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12zM12 14.800a2.800 2.800 0 1 0 0-5.600 2.800 2.800 0 0 0 0 5.600z",
  home: "M4 11l8-7 8 7M6 9.500V20h4v-5.500h4V20h4V9.500",
  calendar: "M6 5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM4 10h16M8 3v4M16 3v4",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
