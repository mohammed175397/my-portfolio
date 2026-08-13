export interface Service {
  title: string;
  description: string;
  icon: string;
}

export const services: Service[] = [
  {
    title: 'Responsive Website Development',
    description:
      'Websites that adapt seamlessly to any screen size, ensuring your audience gets a great experience everywhere.',
    icon: 'responsive',
  },
  {
    title: 'React Development',
    description:
      'Dynamic, interactive web applications built with React — fast, scalable, and easy to maintain.',
    icon: 'react',
  },
  {
    title: 'Landing Pages',
    description:
      'High-converting landing pages designed to capture attention and turn visitors into customers.',
    icon: 'landing',
  },
  {
    title: 'Front-End UI Development',
    description:
      'Pixel-perfect interfaces that match your design vision with smooth interactions and polished details.',
    icon: 'ui',
  },
  {
    title: 'API Integration',
    description:
      'Connect your website to backend services, databases, and third-party tools for full functionality.',
    icon: 'api',
  },
  {
    title: 'Website Improvements & Redesigns',
    description:
      'Refresh outdated sites with modern design, better performance, and an improved user experience.',
    icon: 'redesign',
  },
];
