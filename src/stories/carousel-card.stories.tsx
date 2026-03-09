import type { Meta, StoryObj } from "@storybook/react";
import Image from "next/image";
import { CarouselCard } from "@/shared/ui/molecules/carousel-card";

const meta: Meta<typeof CarouselCard> = {
  title: "Molecules/CarouselCard",
  component: CarouselCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "180px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof CarouselCard>;

export const Default: Story = {
  args: {
    image: (
      <Image
        src="https://picsum.photos/180/180"
        alt="Card"
        width={180}
        height={180}
      />
    ),
    title: "New release",
    description: "Fresh drop this week.",
  },
};
