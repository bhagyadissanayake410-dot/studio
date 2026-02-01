export interface Topic {
  id: string;
  title: string;
  pdf: string;
  video: string;
  shortNote: string;
  revisionNote: string;
  shortNoteStatus?: 'Free' | 'Paid';
  shortNotePrice?: number;
  revisionNoteStatus?: 'Free' | 'Paid';
  revisionNotePrice?: number;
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

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};
