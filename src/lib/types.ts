export interface Topic {
  id: string;
  title: string;
  pdf: string;
  video: string;
  shortNote: string;
  revisionNote: string;
}

export interface SyllabusUnit {
  id: number;
  title: string;
  topics: Topic[];
}

export interface Test {
  id: number;
  title: string;
  sub: string;
  link: string;
  status?: 'Free' | 'Paid';
  price?: number;
}
