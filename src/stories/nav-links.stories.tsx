import type { Meta, StoryObj } from "@storybook/react";
import { NavLinks } from "@/shared/ui/organisms/nav-links";

const meta: Meta<typeof NavLinks> = {
  title: "Organisms/NavLinks",
  component: NavLinks,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <nav style={{ display: "flex", gap: "0.25rem", padding: "1rem", background: "var(--color-primary-bg)" }}>
        <Story />
      </nav>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof NavLinks>;

export const Default: Story = {
  args: {
    items: [
      { href: "#home", label: "Home" },
    ],
  },
};

export const MultipleItems: Story = {
  args: {
    items: [
      { href: "#home", label: "Home" },
      { href: "#catalog", label: "Catalog" },
      { href: "#about", label: "About" },
    ],
  },
};

export const WithActive: Story = {
  args: {
    items: [
      { href: "#home", label: "Home" },
      { href: "#catalog", label: "Catalog" },
      { href: "#about", label: "About" },
    ],
    activeHref: "#catalog",
  },
};
