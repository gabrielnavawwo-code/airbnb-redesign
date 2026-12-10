/* Hand-written for the real source node 239:2831 (approved plan
   docs/plans/components/Navigation.md, revision 1).

   Figma sent exactly one state — the base "Main Navigation". No hover, pressed, focus or disabled
   specimen exists, so no state story is faked here and Navigation.css contains no :hover or :active
   rule (Q-08). The five controls are real links and buttons (Q-07); the focus ring uses the values
   the Button part sourced from Figma 238:2180 / 238:2183.

   The pill's Figma drop-shadow(0 4px 2px / 4%) is deliberately absent (Q-06): no token carries that
   value, so the Default story asserts `box-shadow: none` instead of approximating it.

   `logoHref`, `logoAlt`, `hostHref`, `languageLabel` and `menuLabel` are required props with no
   defaults. The values below — "Logo", "Language", "Menu", "/", "/host" — are demo data the student
   chose in chat (Q-09); they are not Figma copy. The four pill/host labels ARE Figma copy and are
   asserted against the source strings through the component's defaults. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Navigation } from "./Navigation";

const FIGMA_URL =
  "https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/26121548D?node-id=239-2831";

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: { type: "figma", url: FIGMA_URL },
    docs: {
      description: {
        component:
          "The site's top bar at its sourced 1440×81 size: brand mark, search pill, host link, " +
          "language button and account button. The logo and the host label are real links, the " +
          "search pill, globe and avatar pill are real buttons that only report their click — no " +
          "menu, panel or route is built in. `logoHref`, `logoAlt`, `hostHref`, `languageLabel` and " +
          "`menuLabel` are required, so no control can render without an accessible name.",
      },
    },
  },
  args: {
    logoHref: "/",
    logoAlt: "Logo",
    hostHref: "/host",
    languageLabel: "Language",
    menuLabel: "Menu",
  },
  argTypes: {
    logoHref: { control: "text" },
    logoAlt: { control: "text" },
    location: { control: "text" },
    dates: { control: "text" },
    guests: { control: "text" },
    hostHref: { control: "text" },
    hostLabel: { control: "text" },
    languageLabel: { control: "text" },
    menuLabel: { control: "text" },
  },
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma 239:2831 — the base state at source copy, scale and dimensions (1440×81). */
export const Default: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    // Root: a <header> at the sourced size with an opaque white fill and the 1px #DDDDDD border.
    await expect(nav.tagName).toBe("HEADER");
    const navStyle = getComputedStyle(nav);
    await expect(navStyle.width).toBe("1440px");
    await expect(navStyle.height).toBe("81px");
    await expect(navStyle.backgroundColor).toBe("rgb(255, 255, 255)");
    await expect(navStyle.borderTopWidth).toBe("1px");
    await expect(navStyle.borderTopColor).toBe("rgb(221, 221, 221)");

    // Logo: the Figma PNG at 102×32, 79px from the left and 20px from the top, inside a real link.
    // Queried by class, not by accessible name: the name comes from the <img alt>, which the story
    // supplies, so it is asserted on the image itself.
    const logo = nav.querySelector(".ds-navigation__logo")!;
    await expect(logo.tagName).toBe("A");
    await expect(logo).toHaveAttribute("href", "/");
    const logoStyle = getComputedStyle(logo);
    await expect(logoStyle.left).toBe("79px");
    await expect(logoStyle.top).toBe("20px");
    const logoImage = nav.querySelector(".ds-navigation__logo-image")!;
    await expect(logoImage).toHaveAttribute("alt", "Logo");
    await expect(getComputedStyle(logoImage).width).toBe("102px");
    await expect(getComputedStyle(logoImage).height).toBe("32px");

    // Search pill: (543,16), 50px tall, fully rounded, 1px #EBEBEB border, padding 8/28/8/8, gap 24.
    const search = canvas.getByRole("button", { name: /Anywhere/ });
    const searchStyle = getComputedStyle(search);
    await expect(searchStyle.left).toBe("543px");
    await expect(searchStyle.top).toBe("16px");
    await expect(searchStyle.height).toBe("50px");
    await expect(searchStyle.paddingLeft).toBe("28px");
    await expect(searchStyle.paddingRight).toBe("8px");
    await expect(searchStyle.paddingTop).toBe("8px");
    await expect(searchStyle.gap).toBe("24px");
    await expect(searchStyle.borderTopColor).toBe("rgb(235, 235, 235)");
    await expect(searchStyle.borderRadius).toBe("9999px");
    // Q-06: the sourced 4% drop shadow is left out, not approximated by another token.
    await expect(searchStyle.boxShadow).toBe("none");
    await expect(getComputedStyle(nav.querySelector(".ds-navigation__search-fields")!).gap).toBe("16px");

    // The three segments keep the source copy through their defaults, at the sourced type styles.
    await expect(search).toHaveTextContent("Anywhere");
    await expect(search).toHaveTextContent("Any week");
    await expect(search).toHaveTextContent("Add guests");
    const locationStyle = getComputedStyle(nav.querySelector(".ds-navigation__search-location")!);
    await expect(locationStyle.fontSize).toBe("13px");
    await expect(locationStyle.fontWeight).toBe("590");
    await expect(locationStyle.color).toBe("rgb(34, 34, 34)");
    const guestsStyle = getComputedStyle(nav.querySelector(".ds-navigation__search-guests")!);
    await expect(guestsStyle.fontSize).toBe("13px");
    await expect(guestsStyle.fontWeight).toBe("400");
    await expect(guestsStyle.color).toBe("rgb(94, 94, 94)");

    // Two vertical hairlines, 1px wide and 24px tall, in the border-subtle role.
    const dividers = nav.querySelectorAll(".ds-navigation__divider-icon");
    await expect(dividers).toHaveLength(2);
    await expect(getComputedStyle(dividers[0]!).width).toBe("1px");
    await expect(getComputedStyle(dividers[0]!).height).toBe("24px");
    await expect(getComputedStyle(dividers[0]!.querySelector("line")!).stroke).toBe("rgb(235, 235, 235)");

    // Search button: 32px coral circle with the 2px white glass and handle.
    const searchIcon = nav.querySelector(".ds-navigation__search-icon")!;
    await expect(getComputedStyle(searchIcon).width).toBe("32px");
    const circleStyle = getComputedStyle(nav.querySelector(".ds-navigation__search-circle")!);
    await expect(circleStyle.fill).toBe("rgb(255, 56, 92)");
    const glassStyle = getComputedStyle(nav.querySelector(".ds-navigation__search-glass")!);
    await expect(glassStyle.stroke).toBe("rgb(255, 255, 255)");
    await expect(glassStyle.strokeWidth).toBe("2px");

    // Actions box: 249×38 at (1110,20).
    const actionsStyle = getComputedStyle(nav.querySelector(".ds-navigation__actions")!);
    await expect(actionsStyle.left).toBe("1110px");
    await expect(actionsStyle.top).toBe("20px");
    await expect(actionsStyle.width).toBe("249px");
    await expect(actionsStyle.height).toBe("38px");

    // "Become a Host": a real link, 14px/590 #222222, no underline, 11px below the box's top.
    const host = canvas.getByRole("link", { name: "Become a Host" });
    await expect(host).toHaveAttribute("href", "/host");
    const hostStyle = getComputedStyle(host);
    await expect(hostStyle.left).toBe("0px");
    await expect(hostStyle.top).toBe("11px");
    await expect(hostStyle.fontSize).toBe("14px");
    await expect(hostStyle.fontWeight).toBe("590");
    await expect(hostStyle.color).toBe("rgb(34, 34, 34)");
    await expect(hostStyle.textDecorationLine).toBe("none");

    // Globe: a 16px named button at (128,11) whose three paths are 1.5px #222222.
    const language = canvas.getByRole("button", { name: "Language" });
    const languageStyle = getComputedStyle(language);
    await expect(languageStyle.left).toBe("128px");
    await expect(languageStyle.top).toBe("11px");
    await expect(languageStyle.width).toBe("16px");
    await expect(languageStyle.height).toBe("16px");
    const globeCircle = getComputedStyle(nav.querySelector(".ds-navigation__globe-icon circle")!);
    await expect(globeCircle.stroke).toBe("rgb(34, 34, 34)");
    await expect(globeCircle.strokeWidth).toBe("1.5px");
    // The source puts the horizontal line 0.25px below the circle's centre; it stays there.
    await expect(nav.querySelector(".ds-navigation__globe-icon line")!).toHaveAttribute("y1", "8.25");

    // Avatar pill: 81×38 at (168,0), fully rounded, 1px #EBEBEB border, named by menuLabel.
    const menu = canvas.getByRole("button", { name: "Menu" });
    const menuStyle = getComputedStyle(menu);
    await expect(menuStyle.left).toBe("168px");
    await expect(menuStyle.top).toBe("0px");
    await expect(menuStyle.width).toBe("81px");
    await expect(menuStyle.height).toBe("38px");
    await expect(menuStyle.borderTopColor).toBe("rgb(235, 235, 235)");
    await expect(menuStyle.borderRadius).toBe("9999px");

    // Hamburger: three 1.5px #222222 lines, canvas at left 12 / top 13.5 as the source insets it.
    const barsStyle = getComputedStyle(nav.querySelector(".ds-navigation__menu-bars")!);
    await expect(barsStyle.left).toBe("12px");
    await expect(barsStyle.top).toBe("13.5px");
    const bars = nav.querySelectorAll(".ds-navigation__bars-icon line");
    await expect(bars).toHaveLength(3);
    await expect(getComputedStyle(bars[0]!).stroke).toBe("rgb(34, 34, 34)");
    await expect(getComputedStyle(bars[0]!).strokeWidth).toBe("1.5px");

    // Avatar: 30px #717171 circle at (42,2), white silhouette clipped inside it, coral badge.
    const avatarStyle = getComputedStyle(nav.querySelector(".ds-navigation__menu-avatar")!);
    await expect(avatarStyle.left).toBe("42px");
    await expect(avatarStyle.top).toBe("2px");
    await expect(getComputedStyle(nav.querySelector(".ds-navigation__avatar-circle")!).fill).toBe(
      "rgb(113, 113, 113)",
    );
    const figures = nav.querySelectorAll(".ds-navigation__avatar-figure");
    await expect(figures).toHaveLength(2);
    await expect(getComputedStyle(figures[0]!).fill).toBe("rgb(255, 255, 255)");
    await expect(getComputedStyle(figures[1]!).fill).toBe("rgb(255, 255, 255)");
    const badgeStyle = getComputedStyle(nav.querySelector(".ds-navigation__badge")!);
    await expect(badgeStyle.fill).toBe("rgb(255, 56, 92)");
    await expect(badgeStyle.stroke).toBe("rgb(255, 255, 255)");

    // The source's #737373 mask circle is an alpha mask: its colour must never be rendered.
    const painted = Array.from(nav.querySelectorAll("*")).filter((element) => {
      const style = getComputedStyle(element);
      return style.fill === "rgb(115, 115, 115)" || style.stroke === "rgb(115, 115, 115)";
    });
    await expect(painted).toHaveLength(0);

    // Exactly five actionable areas, all real elements: two links and three buttons.
    await expect(nav.querySelectorAll("a[href]")).toHaveLength(2);
    await expect(nav.querySelectorAll("button")).toHaveLength(3);
    await expect(nav.querySelectorAll("[role]")).toHaveLength(0);
  },
};

/** Every control is real: three callbacks fire on click and the two links carry their href. */
export const Callbacks: Story = {
  args: {
    onSearchClick: fn(),
    onLanguageClick: fn(),
    onMenuClick: fn(),
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");

    const search = canvas.getByRole("button", { name: /Anywhere/ });
    await userEvent.click(search);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(1);

    const language = canvas.getByRole("button", { name: "Language" });
    await userEvent.click(language);
    await expect(args.onLanguageClick).toHaveBeenCalledTimes(1);

    const menu = canvas.getByRole("button", { name: "Menu" });
    await userEvent.click(menu);
    await expect(args.onMenuClick).toHaveBeenCalledTimes(1);

    // Clicking the coral circle inside the pill is still one click on the pill button.
    await userEvent.click(canvasElement.querySelector(".ds-navigation__search-submit")!);
    await expect(args.onSearchClick).toHaveBeenCalledTimes(2);

    // The two links are real anchors with the hrefs they were given — no invented route.
    // The logo link is queried by class, as in Default: its name comes from the story's logoAlt.
    await expect(nav.querySelector<HTMLElement>(".ds-navigation__logo")!).toHaveAttribute("href", "/");
    await expect(canvas.getByRole("link", { name: "Become a Host" })).toHaveAttribute("href", "/host");
  },
};

/**
 * Keyboard: Tab reaches the five controls in source order and only the focused one shows the ring.
 * Hovering changes nothing, because the source sends no hover specimen.
 */
export const KeyboardAndFocus: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const nav = canvas.getByTestId("ds-navigation");
    const ring = [
      // The logo link is queried by class, as in Default: its name comes from the story's logoAlt.
      nav.querySelector<HTMLElement>(".ds-navigation__logo")!,
      canvas.getByRole("button", { name: /Anywhere/ }),
      canvas.getByRole("link", { name: "Become a Host" }),
      canvas.getByRole("button", { name: "Language" }),
      canvas.getByRole("button", { name: "Menu" }),
    ];

    for (const control of ring) {
      await userEvent.tab();
      await expect(control).toHaveFocus();
      const style = getComputedStyle(control);
      await expect(style.outlineWidth).toBe("2px");
      await expect(style.outlineStyle).toBe("solid");
      await expect(style.outlineColor).toBe("rgb(211, 211, 211)");
      await expect(style.outlineOffset).toBe("-2px");
      await expect(style.boxShadow).toBe("rgb(34, 34, 34) 0px 0px 0px 4px");
    }

    // The sixth Tab leaves the part; the ring moves with focus and is never on the bar itself.
    await userEvent.tab();
    await expect(nav.contains(document.activeElement)).toBe(false);
    await expect(getComputedStyle(nav).boxShadow).toBe("none");

    // No hover visual exists in the source, so none is written: hovering leaves the pill unchanged.
    const search = canvas.getByRole("button", { name: /Anywhere/ });
    const before = getComputedStyle(search);
    const beforeBackground = before.backgroundColor;
    const beforeBorder = before.borderTopColor;
    await userEvent.hover(search);
    const after = getComputedStyle(search);
    await expect(after.backgroundColor).toBe(beforeBackground);
    await expect(after.borderTopColor).toBe(beforeBorder);
    await expect(after.boxShadow).toBe("none");
  },
};

/* No hover, pressed, disabled or loading story: Figma 239:2831 sends one state and Q-08 chose
   "focus ring only", so no static look-alike state is faked and no state prop exists. */
