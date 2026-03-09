export type MockArtistListItem = {
  id: string;
  name: string;
  imageSrc: string;
  href: string;
  genreLabelKeys: string[];
  countryLabelKey: string;
  coastLabelKey: string;
  popularity: number;
  trend: "up" | "down" | null;
};

const MOCK_IMAGE = "/images/ye1.jpg";

export const mockArtistsList: MockArtistListItem[] = [
  {
    id: "1",
    name: "Artist One",
    imageSrc: MOCK_IMAGE,
    href: "/artists/1",
    genreLabelKeys: ["genreHipHop", "genreRnB"],
    countryLabelKey: "countryUs",
    coastLabelKey: "coastWest",
    popularity: 9840,
    trend: "up",
  },
  {
    id: "2",
    name: "Artist Two",
    imageSrc: MOCK_IMAGE,
    href: "/artists/2",
    genreLabelKeys: ["genrePop", "genreElectronic"],
    countryLabelKey: "countryUk",
    coastLabelKey: "coastOther",
    popularity: 7620,
    trend: "down",
  },
  {
    id: "3",
    name: "Artist Three",
    imageSrc: MOCK_IMAGE,
    href: "/artists/3",
    genreLabelKeys: ["genreRock", "genreIndie"],
    countryLabelKey: "countryFr",
    coastLabelKey: "coastEast",
    popularity: 6510,
    trend: "up",
  },
  {
    id: "4",
    name: "Artist Four",
    imageSrc: MOCK_IMAGE,
    href: "/artists/4",
    genreLabelKeys: ["genreJazz", "genreSoul"],
    countryLabelKey: "countryDe",
    coastLabelKey: "coastSouth",
    popularity: 5200,
    trend: null,
  },
  {
    id: "5",
    name: "Artist Five",
    imageSrc: MOCK_IMAGE,
    href: "/artists/5",
    genreLabelKeys: ["genreHouse", "genreTechno"],
    countryLabelKey: "countryRu",
    coastLabelKey: "coastMidwest",
    popularity: 4890,
    trend: "up",
  },
  {
    id: "6",
    name: "Artist Six",
    imageSrc: MOCK_IMAGE,
    href: "/artists/6",
    genreLabelKeys: ["genreFolk", "genreBlues"],
    countryLabelKey: "countryJp",
    coastLabelKey: "coastOther",
    popularity: 3200,
    trend: "down",
  },
];
