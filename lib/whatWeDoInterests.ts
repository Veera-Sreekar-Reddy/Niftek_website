export const whatWeDoInterestGroups = [
  {
    label: 'AI Products',
    options: [
      'AI Products',
      'AI Learning Buddy',
      'AI Student Advisor',
      'Advisor Copilot',
    ],
  },
  {
    label: 'AI Platform',
    options: ['AI Platform', 'HeyHica - Autonomous Deal Negotiation'],
  },
  {
    label: 'AI Solutions',
    options: [
      'AI Solutions',
      'Agentic AI Solutions',
      'Cross-Tool Workflow Automation',
      'AI Product Engineering',
    ],
  },
  {
    label: 'More',
    options: ['GLP-1 Access and Affordability', 'Services'],
  },
] as const;

export const whatWeDoInterestNames: string[] = whatWeDoInterestGroups.flatMap((group) => [
  ...group.options,
]);

export function isWhatWeDoInterest(value: string): boolean {
  return whatWeDoInterestNames.includes(value);
}

export function contactHref(interest?: string): string {
  if (!interest) {
    return '/contact';
  }
  return `/contact?interest=${encodeURIComponent(interest)}`;
}
