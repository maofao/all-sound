export type MockLatestChangeItem = {
  id: string;
  imageSrc: string;
  title: string;
  description: string;
  href: string;
};

const MOCK_IMAGE = "/images/ye1.jpg";

export const mockLatestChanges: MockLatestChangeItem[] = [
  { id: "1", imageSrc: MOCK_IMAGE, title: "New release", description: "Fresh drop this week.", href: "/review/1" },
  { id: "2", imageSrc: MOCK_IMAGE, title: "Interview", description: "Behind the scenes.", href: "/review/2" },
  { id: "3", imageSrc: MOCK_IMAGE, title: "Mix tape", description: "Curated selection.", href: "/review/3" },
  { id: "4", imageSrc: MOCK_IMAGE, title: "Event recap", description: "Night highlights.", href: "/review/4" },
  { id: "5", imageSrc: MOCK_IMAGE, title: "Single drop", description: "New track out now.", href: "/review/5" },
  { id: "6", imageSrc: MOCK_IMAGE, title: "Collab", description: "Joint project preview.", href: "/review/6" },
  { id: "7", imageSrc: MOCK_IMAGE, title: "Studio session", description: "Work in progress.", href: "/review/7" },
  { id: "8", imageSrc: MOCK_IMAGE, title: "Vinyl restock", description: "Back in print.", href: "/review/8" },
  { id: "9", imageSrc: MOCK_IMAGE, title: "Podcast ep", description: "Latest episode live.", href: "/review/9" },
  { id: "10", imageSrc: MOCK_IMAGE, title: "Tour dates", description: "Cities announced.", href: "/review/10" },
  { id: "11", imageSrc: MOCK_IMAGE, title: "Remix", description: "New take on a classic.", href: "/review/11" },
  { id: "12", imageSrc: MOCK_IMAGE, title: "Sample pack", description: "Free download.", href: "/review/12" },
  { id: "13", imageSrc: MOCK_IMAGE, title: "Chart update", description: "Top entries this week.", href: "/review/13" },
  { id: "14", imageSrc: MOCK_IMAGE, title: "Label news", description: "Roster expansion.", href: "/review/14" },
  { id: "15", imageSrc: MOCK_IMAGE, title: "Year in review", description: "Best of the season.", href: "/review/15" },
];
