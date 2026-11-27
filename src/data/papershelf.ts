// Papers I've read and found interesting. Newest reads first.
export interface Paper {
  title: string;
  by: string;
  year: number;
  url: string;
  /** A line or two on why it's here. */
  note?: string;
}

export const papershelf: Paper[] = [
  { title: 'The Hardware Lottery', by: 'Sara Hooker', year: 2020, url: 'https://arxiv.org/abs/2009.06489' },
];
