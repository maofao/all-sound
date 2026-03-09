import type { Meta, StoryObj } from "@storybook/react";
import { LeaderboardTable } from "@/shared/ui/organisms/leaderboard-table";
import { mockLeaderboard } from "@/shared/mocks";

const meta: Meta<typeof LeaderboardTable> = {
  title: "Organisms/LeaderboardTable",
  component: LeaderboardTable,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem", maxWidth: "480px" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof LeaderboardTable>;

export const Default: Story = {
  args: {
    data: mockLeaderboard,
  },
};
