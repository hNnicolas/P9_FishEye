import { Photographer } from "@/app/types/photographer";
import CardPhotographer from "./CardPhotographer";

type Props = {
  photographers: Photographer[];
};

export default function PhotographerList({ photographers }: Props) {
  return (
    <ul className="mt-8 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
      {photographers.map((photographer, index) => (
        <li key={photographer.id}>
          <CardPhotographer photographer={photographer} priority={index < 3} />
        </li>
      ))}
    </ul>
  );
}
