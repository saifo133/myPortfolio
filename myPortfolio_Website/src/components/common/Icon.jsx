const paths = {
  grad: '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"></path>',
  stack: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"></path>',
  dev: '<path d="M4 16V5h16v11M2 19h20M10 8l-3 2.500 3 2.500M14 8l3 2.500-3 2.500"></path>',
  design:
    '<path d="M13 20H3V4h18v8M3 9h18M9 9v11M15 21l1-3 4-4 2 2-4 4z"></path>',
  mail: '<rect height="14" rx="2" width="18" x="3" y="5"></rect><path d="m3 7 9 6 9-6"></path>',
  phone:
    '<path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"></path>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"></path><circle cx="12" cy="10" r="2.500"></circle>',
  git: '<path d="M9 19c-4 1.500-4-2-6-2m12 5v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.6-.6 1.200-.5 2V22"></path>',
  in: '<rect height="18" rx="3" width="18" x="3" y="3"></rect><path d="M8 11v6M8 7.500v.1M12 17v-6m0 2.500c0-3.500 5-3.500 5 0V17"></path>',
  send: '<path d="M21 3 10 14M21 3l-7 18-4-7-7-4z"></path>',
  work: '<rect height="13" rx="2" width="18" x="3" y="7"></rect><path d="M9 7V4h6v3M3 13h18"></path>',
  link: '<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"></path>',
  cert: '<circle cx="12" cy="9" r="6"></circle><path d="m8.500 14-1.500 8 5-3 5 3-1.500-8"></path>',
  copy: '<rect height="12" rx="2" width="12" x="8" y="8"></rect><path d="M16 8V4H4v12h4"></path>',
  up: '<path d="M12 20V4m-7 7 7-7 7 7"></path>',
  c: '<circle cx="12" cy="12" r="9"></circle><path d="M15 9.500a4 4 0 1 0 0 5"></path>',
};

export default function Icon({ name, markup }) {
  return (
    <svg
      className="i"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: markup || paths[name] }}
    />
  );
}
