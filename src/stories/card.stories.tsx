import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardImage } from "@/shared/ui/molecules/card";

const meta: Meta<typeof Card> = {
  title: "Molecules/Card",
  component: Card,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ maxWidth: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: {
    image: (
      <CardImage
        src="https://picsum.photos/400/250"
        alt="Featured"
        width={400}
        height={250}
      />
    ),
    children: (
      <>
        <h3>Featured</h3>
        <p>Discover new releases and highlights.</p>
      </>
    ),
  },
};

export const CustomContent: Story = {
  args: {
    image: (
      <CardImage
        src="https://picsum.photos/400/200"
        alt="Card"
        width={400}
        height={200}
      />
    ),
    children: (
      <>
        <h3>Title</h3>
        <p>Any text content can go here.</p>
      </>
    ),
  },
};
