import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Accordion, 
  AccordionItem, 
  Select, 
  SelectItem, 
  Button, 
  CheckboxGroup, 
  Checkbox,
  Input,
  Spinner,
  Switch,
  Slider
} from "@heroui/react";
import type { IGenre, IMovieDiscoverParams, TMDBShortBy } from '../types/movie.type';
import { movieGenresApi } from '../services/movie.service';
import { useQuery } from '@tanstack/react-query';
import { useLanguageStore } from '../stores/languageStore';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface FilterProps {
  onApply: (filters: IMovieDiscoverParams) => void;
}

interface SortOption {
  key: string;
  label: string;
}
  
export default function MovieFilter({ onApply }: FilterProps) {
  const { t } = useTranslation();
  const { language } = useLanguageStore();
  
  const INITIAL_VISIBLE_COUNT = 10;
  const [sortBy, setSortBy] = useState<TMDBShortBy>("popularity.desc");
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [dateFrom, setDateFrom] = useState<string>("");
  const [dateTo, setDateTo] = useState<string>("");
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [includeAdult, setIncludeAdult] = useState<boolean>(false);
  const [sliderValue, setSliderValue] = useState<number[] | number>([0, 10]);

  const sortOptions: SortOption[] = [
    { key: "popularity.desc", label: t('sort_options.popularity_desc') },
    { key: "popularity.asc", label: t('sort_options.popularity_asc') },
    { key: "vote_average.desc", label: t('sort_options.rating_desc') },
    { key: "vote_average.asc", label: t('sort_options.rating_asc') },
    { key: "primary_release_date.desc", label: t('sort_options.release_date_desc') },
    { key: "primary_release_date.asc", label: t('sort_options.release_date_asc') },
    { key: "title.asc", label: t('sort_options.title_az') },
    { key: "title.desc", label: t('sort_options.title_za') }
  ];

  const handleApply = () => {
    onApply({
      'primary_release_date.gte': dateFrom,
      'primary_release_date.lte': dateTo,
      'vote_average.gte': Array.isArray(sliderValue) ? sliderValue[0] : 0,
      'vote_average.lte': Array.isArray(sliderValue) ? sliderValue[1] : 10,
      include_adult: includeAdult,
      sort_by: sortBy,
      with_genres: selectedGenres.join(','),
    });
  };

  const { data: genresData, isLoading: isGenresLoading } = useQuery({
    queryKey: ['movieGenres', language],
    queryFn: () => movieGenresApi(),
  });

  const allGenres = genresData?.genres || [];
  const visibleGenres = isExpanded 
    ? allGenres 
    : allGenres.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <div className="w-full flex flex-col gap-4">
      <Accordion 
        variant="splitted" 
        selectionMode="multiple" 
        defaultExpandedKeys={["1"]}
        className="px-0"
      >
        <AccordionItem 
          key="1" 
          title={<span className="font-semibold text-white">{t('filter.sort_title')}</span>}
          className="bg-zinc-900 border border-zinc-800 shadow-sm"
        >
          <div className="p-2 pb-4">
            <Select 
              label={t('filter.sort_by')} 
              selectedKeys={[sortBy]}
              onSelectionChange={(keys) => setSortBy(Array.from(keys)[0] as TMDBShortBy)}
              variant="flat"
              size="sm"
              className="max-w-xs"
            >
              {sortOptions.map((option) => (
                <SelectItem key={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>
          </div>
        </AccordionItem>

        <AccordionItem 
          key="2" 
          title={<span className="font-semibold text-white">{t('filter.title')}</span>}
          className="bg-zinc-900 border border-zinc-800 shadow-sm"
        >
          <div className="p-2 flex flex-col gap-6 pb-4">
            <div>
              <p className="text-xs text-zinc-400 mb-3">{t('filter.genres')}</p>
              <CheckboxGroup
                value={selectedGenres}
                onValueChange={setSelectedGenres}
                orientation="horizontal"
                className="gap-2"
              >
                {isGenresLoading ? (
                  <Spinner size="sm" color="danger" />
                ) : (
                  <>
                    {visibleGenres.map((genre: IGenre) => (
                      <Checkbox 
                        key={genre.id} 
                        value={genre.id.toString()}
                        classNames={{
                          base: `max-w-none m-0 border-zinc-700 bg-zinc-800 
                            data-[selected=true]:bg-danger data-[selected=true]:border-danger 
                            px-3 py-1 rounded-full border transition-all cursor-pointer`,
                          label: "text-tiny text-white",
                          wrapper: "hidden" 
                        }}
                      >
                        {genre.name}
                      </Checkbox>
                    ))}
                  </>
                )}
              </CheckboxGroup>
              <Button
                size="sm"
                variant="light"
                color="danger"
                className="self-start text-xs font-medium data-[hover=true]:bg-transparent pl-0 h-auto"
                onPress={() => setIsExpanded(!isExpanded)}
                endContent={isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                disableRipple
              >
                {isExpanded ? t('actions.show_less') : `${t('actions.show_more')} (${allGenres.length - INITIAL_VISIBLE_COUNT})`}
              </Button>
            </div>

            <div className="border-t border-zinc-800 pt-4 flex flex-col gap-3">
              <p className="text-xs text-zinc-400">{t('filter.release_date')}</p>
              <Input 
                type="date"
                label={t('filter.from')}
                placeholder="YYYY-MM-DD"
                labelPlacement="outside"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="dark"
              />
              <Input 
                type="date"
                label={t('filter.to')}
                placeholder="YYYY-MM-DD"
                labelPlacement="outside"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="dark"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-zinc-200">{ t('filter.adult_content') }</span>
                <span className="text-xs text-zinc-500">{ t('filter.show_adult') }</span>
              </div>
              <Switch 
                size="sm" 
                color="danger"
                isSelected={includeAdult} 
                onValueChange={() => setIncludeAdult(!includeAdult)} 
              />
            </div>
          </div>
          <div className="flex flex-col gap-2 w-full p-3 bg-zinc-900/50 rounded-xl border border-zinc-800">
            <Slider
              label={t('filter.user_score')}
              size="sm"
              step={1}
              minValue={0}
              maxValue={10}
              defaultValue={[0, 10]}
              value={sliderValue} 
              onChange={(val) => setSliderValue(val)} 
              showSteps={true}
              color="danger"
              getValue={(v) => Array.isArray(v) ? `${v[0]} - ${v[1]}` : `${v}`}
              
              classNames={{
                base: "max-w-md",
                track: "border-s-danger-100",
                label: "text-sm font-medium text-zinc-300 mb-1",
                value: "font-bold text-danger-400 text-sm",
                step: "data-[in-range=true]:bg-black/30"
              }}
              marks={[
                { value: 0, label: "0" },
                { value: 5, label: "5" },
                { value: 10, label: "10" },
              ]}
            />
          </div>
        </AccordionItem>
      </Accordion>

      <Button 
        color="danger" 
        className="w-full font-bold h-12" 
        onPress={handleApply}
      >
        {t('filter.apply')}
      </Button>
    </div>
  );
}
