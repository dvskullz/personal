export interface Book {
  title: string;
  author: string;
  status: 'reading' | 'read';
  finishedYear?: number;
  note?: string;
}

export const books: Book[] = [
  {
    title: 'The Pragmatic Programmer',
    author: 'David Thomas & Andrew Hunt',
    status: 'reading',
    note: 'Re-reading with fresh eyes; still holds up remarkably well.',
  },
  {
    title: 'Meditations',
    author: 'Marcus Aurelius',
    status: 'reading',
    note: 'A few pages every morning.',
  },
  {
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    status: 'read',
    finishedYear: 2026,
    note: 'The clearest mental model of distributed systems I have read.',
  },
  {
    title: 'The Creative Act',
    author: 'Rick Rubin',
    status: 'read',
    finishedYear: 2026,
    note: 'Short chapters, great for resetting creative habits.',
  },
  {
    title: 'Deep Work',
    author: 'Cal Newport',
    status: 'read',
    finishedYear: 2025,
    note: 'A good reminder to protect uninterrupted focus time.',
  },
];
