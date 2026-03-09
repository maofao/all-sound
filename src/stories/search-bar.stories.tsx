import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { SearchBar } from "@/shared/ui/molecules/search-bar";

const meta: Meta<typeof SearchBar> = {
  title: "Molecules/SearchBar",
  component: SearchBar,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: "1rem", background: "var(--color-primary-bg)", maxWidth: "360px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof SearchBar>;

function SearchBarControlled(props: { placeholder?: string }) {
  const [value, setValue] = useState("");
  return (
    <SearchBar
      value={value}
      onChange={setValue}
      onSubmit={(v) => console.log("Submit:", v)}
      placeholder={props.placeholder}
    />
  );
}

export const Default: Story = {
  render: () => <SearchBarControlled />,
};

export const WithPlaceholder: Story = {
  render: () => <SearchBarControlled placeholder="Artists, tracks…" />,
};

export const WithValue: Story = {
  render: () => {
    const [value, setValue] = useState("vinyl");
    return (
      <SearchBar
        value={value}
        onChange={setValue}
        onSubmit={(v) => console.log("Submit:", v)}
        placeholder="Search…"
      />
    );
  },
};
