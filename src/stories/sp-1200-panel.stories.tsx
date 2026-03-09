import type { Meta, StoryObj } from "@storybook/react";
import { Sp1200Panel } from "@/shared/ui/organisms/sp-1200-panel";

const meta: Meta<typeof Sp1200Panel> = {
  title: "Organisms/Sp1200Panel",
  component: Sp1200Panel,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem", background: "#f5f0e8", minHeight: "100vh" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof Sp1200Panel>;

export const Default: Story = {
  args: {
    displayLines: ["404", "PAGE NOT FOUND"],
  },
};

export const CustomDisplay: Story = {
  args: {
    displayLines: ["SAMPLE", "LOADED"],
  },
};

export const WithPadPress: Story = {
  args: {
    displayLines: ["404", "TAP PADS"],
    onPadPress: (index) => {
      console.log("Pad pressed:", index);
    },
  },
};
