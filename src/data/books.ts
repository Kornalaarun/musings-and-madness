// Books I'd recommend. Shown beside the log on the home page.
export interface Book {
  title: string;
  by: string;
  /** A line or two on why it's here. */
  note?: string;
}

export const books: Book[] = [
  { title: 'The Maniac', by: 'Benjamín Labatut' },
];
