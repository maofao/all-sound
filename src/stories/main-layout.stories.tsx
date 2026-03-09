import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/shared/ui/atoms/button";
import { VinylRecordIcon } from "@/shared/ui/atoms/icons";
import {
  MainLayout,
  HeroSection,
  CtaSection,
  PlaceholderSection,
  defaultMainLayoutConfig,
  twoColumnMainLayoutConfig,
  threeColumnMainLayoutConfig,
} from "@/shared/ui/layouts/main-layout";

const meta: Meta<typeof MainLayout> = {
  title: "Layouts/MainLayout",
  component: MainLayout,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ minHeight: "100vh", background: "#f5f0e8" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof MainLayout>;

const baseSlots = {
  hero: <HeroSection title="Hello world" />,
  cta: (
    <CtaSection>
      <Button variant="primary" iconRight={<VinylRecordIcon width={20} height={20} />}>
        Next
      </Button>
    </CtaSection>
  ),
  placeholder: <PlaceholderSection label="Widget" />,
};

export const Default: Story = {
  args: {
    config: defaultMainLayoutConfig,
    slots: baseSlots,
  },
};

export const TwoColumns: Story = {
  args: {
    config: twoColumnMainLayoutConfig,
    slots: baseSlots,
  },
};

export const ThreeColumnsWideCta: Story = {
  args: {
    config: threeColumnMainLayoutConfig,
    slots: baseSlots,
  },
};

export const CustomOrder: Story = {
  args: {
    config: {
      sections: [
        { type: "single", widget: "cta" },
        { type: "single", widget: "hero" },
      ],
    },
    slots: baseSlots,
  },
};
