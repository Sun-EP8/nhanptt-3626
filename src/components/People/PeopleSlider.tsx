import { ScrollShadow, Skeleton } from "@heroui/react";
import { useTranslation } from "react-i18next";
import { PersonCard } from "./PersonCard";
import type { IPerson } from "@/types";

interface PeopleSliderProps {
  title: string;
  people: IPerson[];
  isLoading?: boolean;
}

export const PeopleSlider = ({ title, people, isLoading }: PeopleSliderProps) => {
  const { t } = useTranslation();

  return (
    <section className="max-w-7xl mx-auto px-6 py-8">
      <h2 className="text-3xl font-bold mb-6">{title}</h2>
      
      <ScrollShadow 
        className="flex gap-6 overflow-x-auto pb-6 custom-scrollbar" 
        orientation="horizontal"
      >
        {isLoading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-2 flex-shrink-0 w-44">
                <Skeleton className="rounded-lg w-full h-[280px]" />
                <div className="space-y-1">
                  <Skeleton className="w-3/4 h-4 rounded-lg" />
                  <Skeleton className="w-1/2 h-3 rounded-lg" />
                </div>
            </div>
          ))
        ) : (people?.length ?? 0) > 0 ? (
          people.map((person) => (
            <div key={person.id} className="flex-shrink-0 w-60 transition-transform hover:-translate-y-1">
              <PersonCard 
                person={person} 
                onClick={() => console.log("Click person:", person.id)}
              />
            </div>
          ))
        ) : (
          <div className="w-full flex justify-center items-center py-10">
            <p className="text-default-500">{t('no_data', 'No people available')}</p>
          </div>
        )}
      </ScrollShadow>
    </section>
  );
};
