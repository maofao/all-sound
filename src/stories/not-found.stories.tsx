import type { Meta, StoryObj } from "@storybook/react";
import { NextIntlClientProvider } from "next-intl";
import { NotFoundWidget } from "@/shared/ui/widgets/not-found-widget";

const messages = {
  NotFoundPage: {
    displayLine1: "404",
    displayLine2: "PAGE NOT FOUND",
    backHome: "Back to home",
  },
};

const meta: Meta<typeof NotFoundWidget> = {
  title: "Pages/NotFound",
  component: NotFoundWidget,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <NextIntlClientProvider locale="en" messages={messages}>
        <div style={{ background: "#f5f0e8", minHeight: "100vh" }}>
          <Story />
        </div>
      </NextIntlClientProvider>
    ),
  ],
};

export default meta;

type Story = StoryObj<typeof NotFoundWidget>;

export const Default: Story = {};
