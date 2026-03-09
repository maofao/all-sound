import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "@/shared/ui/atoms/button";
import { ArrowRightIcon, VinylRecordIcon } from "@/shared/ui/atoms/icons";

const meta: Meta<typeof Button> = {
  title: "Atoms/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary"],
    },
    disabled: { control: "boolean" },
    children: { control: "text" },
  },
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Primary button",
  },
};

export const LongText: Story = {
  args: {
    variant: "primary",
    children: "Адаптивная кнопка с длинным текстом",
  },
};

export const Disabled: Story = {
  args: {
    variant: "primary",
    children: "Disabled",
    disabled: true,
  },
};

export const SmallViewport: Story = {
  args: {
    variant: "primary",
    children: "Маленький экран",
  },
  parameters: {
    viewport: { defaultViewport: "mobile1" },
  },
};

export const LargeViewport: Story = {
  args: {
    variant: "primary",
    children: "Большой экран",
  },
  parameters: {
    viewport: { defaultViewport: "desktop" },
  },
};

export const WithIconRight: Story = {
  args: {
    variant: "primary",
    children: "Далее",
    iconRight: <ArrowRightIcon />,
  },
};

export const WithVinylIcon: Story = {
  args: {
    variant: "primary",
    children: "Слушать",
    iconRight: <VinylRecordIcon width={20} height={20} />,
  },
};
