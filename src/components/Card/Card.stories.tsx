/* @ds-generated e65e2c60095e3cde — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
/* Hand-written for the real source node 238:2550 (approved plan
   docs/plans/components/Card.md, revision 2). The generator still points at the sample node
   0:5400, so `pnpm ds:gen` reports a conflict on this file and keeps it.

   Figma sent exactly one state — the base "Default Card". No hover, pressed, focus or disabled
   specimen exists and the student chose an inert surface (Q-05), so no state stories are faked
   here. The heart and the dots are decorative (Q-07, Q-08). The source media is a flat #B0B0B0
   surface: the design holds no photo, so the `image` slot is never shown with an invented or
   placeholder picture (plan §7); the stories assert its absence instead. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Card } from "./Card";

const FIGMA_URL =
  "https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/26121548D?node-id=238-2550";

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  parameters: {
    layout: "centered",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "A stay/listing card: photo, location, subtitle, dates, rating and price per night. " +
          "Inert by design — it has no click target and no Tab stop of its own; a consumer that " +
          "needs a clickable card wraps or links it. `alt` is required whenever `image` is given.",
      },
    },
  },
  args: { title: "Groveland, California" },
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    dates: { control: "text" },
    price: { control: "text" },
    priceUnit: { control: "text" },
    rating: { control: "text" },
    image: { control: "text" },
    alt: { control: "text" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 238:2550 — base state at the source copy and dimensions (303 wide, media 303×287). */
export const Default: Story = {
  args: {
    title: "Groveland, California",
    subtitle: "Yosemite National Park",
    dates: "Oct 23 - 28",
    price: "$289",
    rating: "4.91",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");

    // Source copy, line by line; priceUnit keeps its source default " night".
    await expect(card).toHaveTextContent("Groveland, California");
    await expect(card).toHaveTextContent("Yosemite National Park");
    await expect(card).toHaveTextContent("Oct 23 - 28");
    await expect(card).toHaveTextContent("$289 night");
    await expect(card).toHaveTextContent("4.91");

    // Sourced geometry: root 303px wide; media 287px tall, 12px radius, flat placeholder surface.
    await expect(getComputedStyle(card).width).toBe("303px");
    const mediaStyle = getComputedStyle(card.querySelector(".ds-card__media")!);
    await expect(mediaStyle.height).toBe("287px");
    await expect(mediaStyle.borderRadius).toBe("12px");
    await expect(mediaStyle.backgroundColor).toBe("rgb(176, 176, 176)");
    // The design holds no photo: without `image` the media shows only its placeholder surface.
    await expect(canvas.queryByRole("img")).toBeNull();

    // Heart: 24×24, 16px from the media's top and right, scrim fill at 0.3 + white 2px stroke,
    // decorative and out of the accessibility tree.
    const saveStyle = getComputedStyle(card.querySelector(".ds-card__save")!);
    await expect(saveStyle.top).toBe("16px");
    await expect(saveStyle.right).toBe("16px");
    const heart = card.querySelector(".ds-card__save-icon")!;
    await expect(getComputedStyle(heart).width).toBe("24px");
    await expect(heart).toHaveAttribute("aria-hidden", "true");
    const heartStyle = getComputedStyle(card.querySelector(".ds-card__save-icon path")!);
    await expect(heartStyle.fill).toBe("rgb(34, 34, 34)");
    await expect(heartStyle.fillOpacity).toBe("0.3");
    await expect(heartStyle.stroke).toBe("rgb(255, 255, 255)");

    // Dots: 49px wide, 5 circles, the 5th really is r=2, dot 1 white, dots 2–5 #DDDDDD, decorative.
    const dots = card.querySelector(".ds-card__dots-icon")!;
    await expect(getComputedStyle(dots).width).toBe("49px");
    await expect(dots).toHaveAttribute("aria-hidden", "true");
    const circles = card.querySelectorAll(".ds-card__dots-icon circle");
    await expect(circles).toHaveLength(5);
    await expect(getComputedStyle(circles[0]!).fill).toBe("rgb(255, 255, 255)");
    await expect(getComputedStyle(circles[4]!).fill).toBe("rgb(221, 221, 221)");
    await expect(circles[4]!).toHaveAttribute("r", "2");

    // Body sits 16px below the media; the star takes its 16×16 box beside the rating value.
    await expect(getComputedStyle(card.querySelector(".ds-card__body")!).marginTop).toBe("16px");
    const starStyle = getComputedStyle(card.querySelector(".ds-card__rating-star")!);
    await expect(starStyle.width).toBe("16px");
    await expect(starStyle.height).toBe("16px");

    // The price is one paragraph with two weight runs: "$289" at 590 and " night" at 400.
    const amount = card.querySelector(".ds-card__price-amount")!;
    const unit = card.querySelector(".ds-card__price-unit")!;
    await expect(amount.parentElement).toBe(card.querySelector(".ds-card__price"));
    await expect(getComputedStyle(amount).fontWeight).toBe("590");
    await expect(getComputedStyle(unit).fontWeight).toBe("400");

    // Colours: title/price/rating #222222, subtitle/dates #5E5E5E.
    await expect(getComputedStyle(card.querySelector(".ds-card__title")!).color).toBe("rgb(34, 34, 34)");
    await expect(getComputedStyle(card.querySelector(".ds-card__subtitle")!).color).toBe("rgb(94, 94, 94)");
    await expect(getComputedStyle(card.querySelector(".ds-card__dates")!).color).toBe("rgb(94, 94, 94)");

    // Inert part (Q-05): nothing inside is focusable and Tab makes no stop in the card.
    await expect(card.querySelectorAll("a[href], button, input, select, textarea, [tabindex]")).toHaveLength(0);
    await userEvent.tab();
    await expect(card).not.toHaveFocus();
    await expect(card.contains(document.activeElement)).toBe(false);
  },
};

/**
 * Every optional prop omitted: each one removes exactly its element and the rest keeps the
 * source geometry. The heart and the dots stay — they are unconditional in the source.
 */
export const RequiredPropsOnly: Story = {
  args: { title: "Groveland, California" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const card = canvas.getByTestId("ds-card");

    await expect(card).toHaveTextContent("Groveland, California");

    // Omitting subtitle/dates leaves the title as the only info line.
    await expect(card.querySelector(".ds-card__info")!.querySelectorAll("p")).toHaveLength(1);
    // Omitting rating removes the whole star + value block; omitting price the whole paragraph.
    await expect(card.querySelector(".ds-card__rating")).toBeNull();
    await expect(card.querySelector(".ds-card__price")).toBeNull();
    // Omitting image leaves the media as the flat placeholder surface.
    await expect(canvas.queryByRole("img")).toBeNull();

    // The decorative graphics are not conditional.
    await expect(card.querySelector(".ds-card__save-icon")).not.toBeNull();
    await expect(card.querySelectorAll(".ds-card__dots-icon circle")).toHaveLength(5);

    // The rest stays at source geometry.
    await expect(getComputedStyle(card).width).toBe("303px");
    const mediaStyle = getComputedStyle(card.querySelector(".ds-card__media")!);
    await expect(mediaStyle.height).toBe("287px");
    await expect(mediaStyle.backgroundColor).toBe("rgb(176, 176, 176)");
  },
};

/* Figma has no hover/pressed/focus/disabled specimen and the part is inert, so state is not a
   prop and no static look-alike story is faked. The starter `.ds-card:focus-visible` ring is
   kept unchanged for consumers that make the root focusable; no Focus story is invented here. */
