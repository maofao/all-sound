export type MockPopularArtist = {
  id: string;
  name: string;
  imageSrc: string;
  href: string;
};

const MOCK_IMAGE = "/images/ye1.jpg";

export const mockPopularArtists: MockPopularArtist[] = [
  { id: "1", name: "Artist One", imageSrc: MOCK_IMAGE, href: "/artists/1" },
  { id: "2", name: "Artist Two", imageSrc: MOCK_IMAGE, href: "/artists/2" },
  { id: "3", name: "Artist Three", imageSrc: MOCK_IMAGE, href: "/artists/3" },
  { id: "4", name: "Artist Four", imageSrc: MOCK_IMAGE, href: "/artists/4" },
  { id: "5", name: "Artist Five", imageSrc: MOCK_IMAGE, href: "/artists/5" },
  { id: "6", name: "Artist Six", imageSrc: MOCK_IMAGE, href: "/artists/6" },
  { id: "7", name: "Artist Seven", imageSrc: MOCK_IMAGE, href: "/artists/7" },
  { id: "8", name: "Artist Eight", imageSrc: MOCK_IMAGE, href: "/artists/8" },
  { id: "9", name: "Artist Nine", imageSrc: MOCK_IMAGE, href: "/artists/9" },
  { id: "10", name: "Artist Ten", imageSrc: MOCK_IMAGE, href: "/artists/10" },
];
