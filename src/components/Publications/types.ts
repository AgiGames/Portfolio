export interface Paper {
  title: string;
  abstract: string | null;
  year: number | null;
  url: string;
  authors: {
    authorId: string | null;
    name: string;
  }[];
}