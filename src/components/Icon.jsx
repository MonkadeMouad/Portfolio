const paths = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  down: 'M12 4v16m-6-6 6 6 6-6',
  out: 'M5 19 19 5M6 5h13v13',
  up: 'M12 20V4m-6 6 6-6 6 6',
  menu: 'M3 7h18M3 17h18',
  close: 'M5 5l14 14M5 19 19 5',
  moon: 'M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4',
  file: 'M6 2h8l5 5v15H5V2ZM14 2v6h5M9 12h6m-6 4h4',
  pin: 'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  Email: 'M4 4.5h16q2 0 2 2v11q0 2-2 2H4q-2 0-2-2v-11q0-2 2-2ZM3 6l9 7 9-7',
  GitHub:
    'M9 22v-4c-4 1-4-2-6-2m12 6v-4c0-1-.3-1.6-1-2 3.8-.4 7-1.9 7-7 0-1.4-.5-2.6-1.5-3.6.1-.5.6-2-.2-3.4-1.6 0-3.7 1.5-3.7 1.5a15 15 0 0 0-7.2 0S6.3 2 4.7 2c-.8 1.4-.3 2.9-.2 3.4A5 5 0 0 0 3 9c0 5.1 3.2 6.6 7 7-.7.4-1 1-1 2',
  LinkedIn:
    'M5 3a1.6 1.6 0 1 0 0 3.2A1.6 1.6 0 1 0 5 3ZM3.5 9.5h3V21h-3ZM10 9.5h3v1.6c2-3.3 8-2.7 8 3.1V21h-3.3v-6c0-3.7-4.4-3.5-4.4 0v6H10Z',
  globe:
    'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20Z',
}
export default function Icon({ name, size = 19 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
