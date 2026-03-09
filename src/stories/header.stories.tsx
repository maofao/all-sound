import type { Meta, StoryObj } from "@storybook/react";
import { Header } from "@/shared/ui/organisms/header";
import { NavLinks } from "@/shared/ui/organisms/nav-links";
import { VinylRecordIcon } from "@/shared/ui/atoms/icons";

const meta: Meta<typeof Header> = {
  title: "Organisms/Header",
  component: Header,
  tags: ["autodocs"],
  argTypes: {
    logo: { control: false },
    nav: { control: false },
    actions: { control: false },
  },
};

export default meta;

type Story = StoryObj<typeof Header>;

const defaultNavItems = [
  { href: "#", label: "Home" },
  { href: "#artists", label: "Artists" },
  { href: "#bible", label: "Bible" },
  { href: "#review", label: "Review" },
  { href: "#balling", label: "Balling" },
  { href: "#profile", label: "Profile" },
];

export const Default: Story = {
  args: {
    logo: (
      <>
        <VinylRecordIcon width={28} height={28} aria-hidden />
        <span>Allsound</span>
      </>
    ),
    nav: <NavLinks items={defaultNavItems} />,
  },
};

export const WithActions: Story = {
  args: {
    logo: (
      <>
        <VinylRecordIcon width={28} height={28} aria-hidden />
        <span>Allsound</span>
      </>
    ),
    nav: <NavLinks items={defaultNavItems} />,
    actions: <button type="button">Action</button>,
  },
};

export const WithActiveReview: Story = {
  args: {
    logo: (
      <>
        <VinylRecordIcon width={28} height={28} aria-hidden />
        <span>Allsound</span>
      </>
    ),
    nav: <NavLinks items={defaultNavItems} activeHref="#review" />,
  },
};

export const AuthenticatedUser: Story = {
  args: {
    logo: (
      <>
        <VinylRecordIcon width={28} height={28} aria-hidden />
        <span>Allsound's (User)</span>
      </>
    ),
    nav: <NavLinks items={defaultNavItems} />,
  },
};

export const StickyContext: Story = {
  args: {
    ...Default.args,
  },
  parameters: {
    layout: "fullscreen",
  },
  decorators: [
    (Story) => (
      <div style={{ minHeight: "200vh", paddingTop: 0 }}>
        <Story />
        <div style={{ padding: "2rem", maxWidth: "60ch" }}>
          <p>
            Scroll down to see the header stick to the top. The header stays
            visible while content scrolls underneath.
          </p>
        </div>
      </div>
    ),
  ],
};
