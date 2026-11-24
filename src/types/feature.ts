export type Feature = {
  id: number;
  image: string;
  title: string;
  paragraph: string;
  points: Array<{ title: string; description: string }>;
};
