/* @ds-generated 4b38e965ad008b76 — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Button (0:4856)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";

/* The generator still points at the sample node 0:4856. variant="primary" now
   comes from the real set "Primary Buttons" (238:2153). */
const FIGMA_URL =
  "https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/?node-id=238-2153";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: { description: { component: "A button that runs the main action. Use only one Primary button per screen." } },
  },
  args: { variant: "primary", size: "m", hasIcon: false, loading: false, children: "Button", onClick: fn() },
  argTypes: {
    variant: { control: "inline-radio", options: ["primary", "secondary", "outline", "tertiary"] },
    size: { control: "inline-radio", options: ["l", "m", "s"] },
    hasIcon: { control: "boolean" },
    loading: { control: "boolean" },
    children: { control: "text" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

export const Secondary: Story = {
  args: { variant: "secondary" },
};

export const Outline: Story = {
  args: { variant: "outline" },
};

export const Tertiary: Story = {
  args: { variant: "tertiary" },
};

export const HasIcon: Story = { args: { hasIcon: true } };

/** Every Figma variant side by side, to compare with Figma — Type × Size. */
export const Matrix: Story = {
  parameters: { controls: { disable: true } },
  render: (args) => (
    <div style={{ display: "grid", gap: 16 }}>
      {(["primary","secondary","outline","tertiary"] as const).map((variant) => (
        <div key={variant} style={{ display: "flex", gap: 12, alignItems: "center" }}>
          {(["l","m","s"] as const).map((size) => (
            <Button key={size} {...args} variant={variant} size={size} />
          ))}
        </div>
      ))}
    </div>
  ),
};

/* ── variant="primary" from Figma set 238:2153 ──────────────────────────────
   Size: Figma "Full Width" → size="l", Figma "Small" → size="s".
   State is never a prop: focus and disabled are driven by real keyboard and
   native attributes below. Hover and Pressed are CSS :hover / :active, which
   userEvent cannot trigger (it dispatches synthetic events without moving the
   real pointer), so they are verified with real Playwright pointer input
   instead of a play assertion — no static look-alike stories are faked here. */

/** Figma 238:2164 — State=Default, Size=Full Width, Icon=Off. */
export const PrimaryFullWidth: Story = {
  args: { variant: "primary", size: "l" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toHaveTextContent("Button");
    await userEvent.click(button);
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2166 — State=Default, Size=Small, Icon=Off. */
export const PrimarySmall: Story = {
  args: { variant: "primary", size: "s" },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByTestId("ds-button"));
    await expect(args.onClick).toHaveBeenCalledTimes(1);
  },
};

/** Figma 238:2180 / 238:2183 — Focus is a two-layer ring reached only by keyboard. */
export const Focus: Story = {
  args: { variant: "primary", size: "l" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");

    await userEvent.tab();
    await expect(button).toHaveFocus();

    const focused = getComputedStyle(button);
    await expect(focused.outlineStyle).toBe("solid");
    await expect(focused.outlineWidth).toBe("2px");
    await expect(focused.outlineOffset).toBe("-2px");
    await expect(focused.boxShadow).not.toBe("none");
    await expect(focused.boxShadow).toMatch(/4px/);
  },
};

/** Figma 238:2186 / 238:2158 — Disabled is flat, keeps its label, and never calls back. */
export const Disabled: Story = {
  args: { variant: "primary", size: "l", disabled: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");

    await expect(button).toBeDisabled();
    await expect(button).toHaveTextContent("Button");
    await expect(getComputedStyle(button).backgroundImage).toBe("none");

    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();

    await userEvent.tab();
    await expect(button).not.toHaveFocus();
  },
};

/** Figma 238:2168 / 238:2174 — Loading replaces the label with three static dots. */
export const Loading: Story = {
  args: { variant: "primary", size: "l", loading: true },
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");

    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-busy", "true");
    await expect(canvas.queryByText("Button")).toBeNull();
    await expect(button.querySelectorAll("circle")).toHaveLength(3);
    await expect(getComputedStyle(button).backgroundImage).toBe("none");

    await userEvent.click(button);
    await expect(args.onClick).not.toHaveBeenCalled();
  },
};

/** Loading at Size=Small (Figma 238:2174), to compare the two dot wrappers. */
export const LoadingSmall: Story = {
  args: { variant: "primary", size: "s", loading: true },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByTestId("ds-button");
    await expect(button).toBeDisabled();
    await expect(button.querySelectorAll("circle")).toHaveLength(3);
  },
};

/* Figma 의 State variant(hover, pressed, disabled)는 prop 이 아니다.
   코드에서는 CSS 의사클래스(:hover/:active/:focus-visible)와 disabled 속성이 처리한다.
   실제 상호작용과 어긋나지 않도록 story 로 고정하지 않는다. */
