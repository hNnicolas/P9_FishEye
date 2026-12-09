export type Media = {
  id: number;
  title: string;
  likes: number;
  date: string;
  image?: string;
  video?: string;
};

export const mediaSrc = (media: Media) =>
  `/images/${media.image ?? media.video}`;
