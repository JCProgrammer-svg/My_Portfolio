export const LINKEDIN = 'https://www.linkedin.com/in/junaid-ashraf-1478573b2'
export const GITHUB = 'https://github.com/JCProgrammer-svg'
export const EMAIL = 'junaidash55@gmail.com'

export const NAV = [
  { href: '#about', label: 'About' },
  { href: '#project', label: 'Projects' },
  { href: '#work', label: 'What I do' },
  { href: '#experience', label: 'Experience' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#contact', label: 'Contact' },
]

export const PROJECTS = [
  {
    id: 'space-shooter',
    title: 'Space Shooter',
    media: 'video',
    text: "A two-player space duel on one keyboard, built with Python and Pygame. Each pilot holds one half of the screen and tries to drain the other's health bar.",
    bullets: [
      'Three firing directions, each with its own 400 ms cooldown',
      'Custom hit detection for the polygon ships',
      'Health bars and a winner screen',
    ],
    tags: 'P1: WASD + F R C · P2: arrows + J I M',
    repo: 'https://github.com/JCProgrammer-svg/Space-Shooter',
  },
  {
    id: 'robotic-arm',
    title: 'Robotic arm',
    media: 'image',
    reverse: true,
    image: 'robotic-arm.jpg',
    alt: 'The robotic arm on a workbench: a black jointed arm on a round base with a wooden gripper at the top, servo motors and wires visible',
    text: 'A hand-built robotic arm with a gripper, controlled from a phone. The Dabble app sends commands over Bluetooth to an Arduino, which drives the DC motors, sets two servos and opens and closes the robotic hand.',
    bullets: [
      "PWM speed control of the main motors from the app's Motor Control module",
      "Gripper servo opens and closes from the phone's proximity sensor",
      'Two extra motors switch on when you tilt the phone',
    ],
    tags: 'Arduino · C++ · Bluetooth · Servo motors · Dabble',
    repo: 'https://github.com/JCProgrammer-svg/Dabble-Robotic-Hand-Control-',
  },
  {
    id: 'lustra',
    title: 'LUSTRA online store',
    media: 'image',
    image: 'lustra.jpg',
    imageBg: '#E9E8E6',
    alt: 'The LUSTRA store home page running in a browser: a green and white clothing shop with the headline Elevate Your Everyday Style and two models on stools',
    text: 'A full-stack clothing store built with the MERN stack. Shoppers can browse by category, pick a size, save favourites, fill a cart and place an order. It was created as a team project, together with other course members, during the Full Stack Web Development course at Muhammad Ali Jinnah University.',
    bullets: [
      'Sign-up and login with hashed passwords and JWT tokens',
      'Shop, categories, product pages, wishlist and cart',
      'Checkout with order history and status tracking',
    ],
    tags: 'MongoDB · Express · React · Node.js · Tailwind',
    repo: 'https://github.com/JCProgrammer-svg/Online-store-using-MERN-stack',
    last: true,
  },
]

export const CERTS = [
  {
    id: 1,
    short: 'Full Stack Web Dev',
    sub: 'MAJU · Sep 2026',
    title: 'Full Stack Web Development',
    issuer: 'Center for Skills & Professional Development, Muhammad Ali Jinnah University · September 2026',
    text: 'Training program in full stack web development. The LUSTRA online store was created as a team project during this course, together with other course members.',
    link: { href: '#project', label: 'See the project →' },
  },
  {
    id: 2,
    short: 'Industrial Networking',
    sub: 'Jun 2026',
    title: 'Industrial Networking Essentials - HL',
    issuer: 'NanoTechX, through Cisco Networking Academy · Issued June 2026',
    text: 'Foundations of industrial networking: IT/OT integration, network segmentation, Ethernet, IP addressing and industrial protocols, with hands-on practice in Cisco Packet Tracer.',
  },
  {
    id: 3,
    short: 'Packet Tracer',
    sub: 'May 2026',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy · Issued May 2026',
    text: 'Networking simulation course.',
  },
]

export const WORK = [
  { title: 'Full stack development', text: 'Complete web apps with a database, an API and a React interface.', tags: 'MongoDB · Express · React · Node.js', art: 'arc' },
  { title: 'Web design', text: 'Visually appealing, user-friendly websites built with WordPress.', tags: 'WordPress · HTML', art: 'layers' },
  { title: 'Code and robotics', text: 'C++ and Python programming, Pygame games and robotics.', tags: 'C++ · Python · Pygame · Robotics', art: 'waves' },
]
