import type { Meta, StoryObj } from "@storybook/react";
import { NextIntlClientProvider } from "next-intl";
import { LatestChangesWidget } from "@/shared/ui/widgets/latest-changes-widget";

const messages = {
  LatestChanges: {
    title: "What was today",
    ariaLabel: "Latest changes carousel",
  },
};

const meta: Meta<typeof LatestChangesWidget> = {
  title: "Widgets/LatestChangesWidget",
  component: LatestChangesWidget,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <div style={{ padding: "2rem", background: "#f5f0e8", maxWidth: "100%" }}>
          <Story />
        </div>
      </NextIntlClientProvider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof LatestChangesWidget>;

export const Default: Story = {};
