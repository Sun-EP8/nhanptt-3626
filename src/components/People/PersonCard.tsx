import { Card, CardBody, CardFooter, Image } from "@heroui/react";
import type { ICastMember, IPerson } from "@/types";

interface PersonCardProps {
  person: IPerson | ICastMember;
  onClick?: () => void;
}

export const PersonCard = ({ person, onClick }: PersonCardProps) => {
  const knownForText = (person as IPerson).known_for !== undefined ? (person as IPerson).known_for
    .slice(0, 2)
    .map((item) => item.title || item.name)
    .join(", ") : null;

  const imageUrl = person.profile_path 
    ? `${import.meta.env.VITE_IMAGE_BASE_URL}${person.profile_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <Card 
      shadow="sm" 
      isPressable 
      onPress={onClick}
      className="w-full h-full border-none hover:scale-[1.02] transition-transform"
    >
      <CardBody className="p-0 overflow-visible bg-black">
        <Image
          shadow="sm"
          radius="lg"
          width="100%"
          alt={person.name}
          className="w-full object-cover h-[350px]"
          src={imageUrl}
        />
      </CardBody>
      <CardFooter className="absolute flex flex-col bottom-0 z-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-12 pb-3">
        <b className="text-medium line-clamp-1 text-white">{person.name}</b>
        
        <p className="text-tiny text-default-500 font-semibold uppercase tracking-wide">
          {person.known_for_department}
        </p>

        {knownForText && (
          <p className="text-tiny text-default-400 mt-1 line-clamp-2 h-8">
            {knownForText}
          </p>
        )}
      </CardFooter>
    </Card>
  );
};
