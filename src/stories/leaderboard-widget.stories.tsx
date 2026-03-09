import type { Meta, StoryObj } from "@storybook/react";
import { LeaderboardWidget } from "@/shared/ui/widgets/leaderboard-widget";

const meta: Meta<typeof LeaderboardWidget> = {
  title: "Widgets/LeaderboardWidget",
  component: LeaderboardWidget,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem", background: "#f5f0e8", maxWidth: "560px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof LeaderboardWidget>;

export const Default: Story = {};
