export type CloudSectionId =
  | 'frameworks'
  | 'deploy'
  | 'run'
  | 'scale'
  | 'private-cloud'
  | 'pricing'
  | 'customers'
  | 'faq'
  | 'get-started';

export type CloudSection = {
  id: CloudSectionId;
  title: string;
  href: string;
  order: number;
  contents?: boolean;
};

export const CLOUD_SECTIONS: CloudSection[] = [
  {
    id: 'frameworks',
    title: 'Pick your framework',
    href: '#frameworks',
    order: 1,
    contents: true,
  },
  { id: 'deploy', title: 'Deploy', href: '#deploy', order: 2, contents: true },
  { id: 'run', title: 'Run', href: '#run', order: 3, contents: true },
  { id: 'scale', title: 'Scale', href: '#scale', order: 4, contents: true },
  {
    id: 'private-cloud',
    title: 'Private Cloud',
    href: '#private-cloud',
    order: 5,
  },
  { id: 'pricing', title: 'Pricing', href: '#pricing', order: 6 },
  { id: 'customers', title: 'Customers', href: '#customers', order: 7 },
  { id: 'faq', title: 'FAQ', href: '#faq', order: 8 },
  {
    id: 'get-started',
    title: 'Get started',
    href: '#get-started',
    order: 9,
  },
];

export const CLOUD_CONTENTS = CLOUD_SECTIONS.filter(
  (section) => section.contents,
);

export function cloudSection(id: CloudSectionId): CloudSection {
  const section = CLOUD_SECTIONS.find((item) => item.id === id);
  if (!section) throw new Error(`Unknown cloud section: ${id}`);
  return section;
}
