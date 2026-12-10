import { forwardRef, useId } from "react";
import type { HTMLAttributes, MouseEvent } from "react";
import logoSrc from "./logo.png";
import "./Navigation.css";

export interface NavigationProps extends Omit<HTMLAttributes<HTMLElement>, "children"> {
  /** Destination of the brand mark. Required: the source declares no route. */
  logoHref: string;
  /** Accessible name for the logo picture, which has no text in the design. Required. */
  logoAlt: string;
  /** First search-pill segment. Semibold 13px. */
  location?: string;
  /** Second search-pill segment. Semibold 13px. */
  dates?: string;
  /** Third search-pill segment. Regular 13px, tertiary colour. */
  guests?: string;
  /** Called when the search pill is clicked or activated with the keyboard. */
  onSearchClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Destination of the "Become a Host" link. Required: the source declares no route. */
  hostHref: string;
  /** Label of the host link. Semibold 14px. */
  hostLabel?: string;
  /** Accessible name for the icon-only globe button. Required. */
  languageLabel: string;
  /** Called when the globe button is clicked or activated with the keyboard. */
  onLanguageClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Accessible name for the icon-only menu/avatar button. Required. */
  menuLabel: string;
  /** Called when the menu/avatar button is clicked or activated with the keyboard. */
  onMenuClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

/* Figma node 239:2831, assets read 2026-12-10. Geometry, size and stroke are kept unchanged and
   every fill/stroke comes from a semantic token in Navigation.css, so no glyph uses currentColor. */

/* Source: two 24×1 lines (`imgLine1`, `imgLine2`) inside a 0-wide wrapper rotated 90°. The rotation
   is folded into the geometry: the rendered result is a 1×24 vertical hairline. */
const dividerGlyph = (
  <svg className="ds-navigation__divider-icon" width="1" height="24" viewBox="0 0 1 24" fill="none" focusable="false" aria-hidden="true">
    <line x1="0.5" y1="0" x2="0.5" y2="24" />
  </svg>
);

/* Source `imgGroup2`: 32×32, coral circle r=16 plus a 2px white glass (r=4 at 15,15) and handle.
   The source declares no linecap, so none is added. */
const searchGlyph = (
  <svg className="ds-navigation__search-icon" width="32" height="32" viewBox="0 0 32 32" fill="none" focusable="false" aria-hidden="true">
    <circle className="ds-navigation__search-circle" cx="16" cy="16" r="16" />
    <circle className="ds-navigation__search-glass" cx="15" cy="15" r="4" />
    <line className="ds-navigation__search-handle" x1="21.2929" y1="21.7071" x2="17.0503" y2="17.4645" />
  </svg>
);

/* Source `imgEllipse11` + `imgEllipse12` + `imgLine8`, composed into the 16×16 box the source lays
   out. Each canvas overflows that box by 0.75px, so overflow stays visible. The horizontal line
   sits at y=8.25 — 0.25px below the circle's centre in the source, kept as sourced. */
const globeGlyph = (
  <svg className="ds-navigation__globe-icon" width="16" height="16" viewBox="0 0 16 16" fill="none" focusable="false" aria-hidden="true">
    <circle cx="8" cy="8" r="8" />
    <ellipse cx="8" cy="8" rx="3" ry="8" />
    <line x1="0" y1="8.25" x2="16" y2="8.25" />
  </svg>
);

/* Source `imgFrame17`: 14×9.5, three 1.5px lines at y 0.75 / 4.75 / 8.75. */
const barsGlyph = (
  <svg className="ds-navigation__bars-icon" width="14" height="9.5" viewBox="0 0 14 9.5" fill="none" focusable="false" aria-hidden="true">
    <line x1="0" y1="0.75" x2="14" y2="0.75" />
    <line x1="0" y1="4.75" x2="14" y2="4.75" />
    <line x1="0" y1="8.75" x2="14" y2="8.75" />
  </svg>
);

/**
 * The site's top bar: brand mark, search pill, host link, language button and account button.
 * Figma node 239:2831 sends one state only, so there is no hover, pressed or disabled look here —
 * the five controls are real links and buttons with a keyboard-visible focus ring and nothing else.
 * The badge dot on the avatar is part of the base state and always renders.
 */
export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  {
    className,
    logoHref,
    logoAlt,
    location = "Anywhere",
    dates = "Any week",
    guests = "Add guests",
    onSearchClick,
    hostHref,
    hostLabel = "Become a Host",
    languageLabel,
    onLanguageClick,
    menuLabel,
    onMenuClick,
    ...rest
  },
  ref,
) {
  const clipId = useId();
  const classes = ["ds-navigation", className].filter(Boolean).join(" ");

  /* Source `imgGroup3` (30px circle), `imgGroup6` (white head + body) clipped by `imgGroup5`
     (a 24.375px alpha mask whose own fill never renders), and `imgEllipse8` (the 12px badge).
     viewBox "2 -2 32 34" is the union of those boxes inside the source's 32×34 avatar group. */
  const avatarGlyph = (
    <svg className="ds-navigation__avatar-icon" width="32" height="34" viewBox="2 -2 32 34" fill="none" focusable="false" aria-hidden="true">
      <circle className="ds-navigation__avatar-circle" cx="17" cy="17" r="15" />
      <clipPath id={clipId}>
        <circle cx="17" cy="17" r="12.1875" />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <circle className="ds-navigation__avatar-figure" cx="17" cy="15.1225" r="6.5625" />
        <circle className="ds-navigation__avatar-figure" cx="17" cy="31.0625" r="11.25" />
      </g>
      <circle className="ds-navigation__badge" cx="28" cy="4" r="5.5" />
    </svg>
  );

  return (
    <header ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      <a className="ds-navigation__logo" href={logoHref}>
        <img className="ds-navigation__logo-image" src={logoSrc} alt={logoAlt} width="102" height="32" />
      </a>

      <button type="button" className="ds-navigation__search" onClick={onSearchClick}>
        <span className="ds-navigation__search-fields">
          <span className="ds-navigation__search-location">{location}</span>
          <span className="ds-navigation__search-divider">{dividerGlyph}</span>
          <span className="ds-navigation__search-dates">{dates}</span>
          <span className="ds-navigation__search-divider">{dividerGlyph}</span>
          <span className="ds-navigation__search-guests">{guests}</span>
        </span>
        <span className="ds-navigation__search-submit">{searchGlyph}</span>
      </button>

      <div className="ds-navigation__actions">
        <a className="ds-navigation__host" href={hostHref}>
          {hostLabel}
        </a>

        <button
          type="button"
          className="ds-navigation__language"
          aria-label={languageLabel}
          onClick={onLanguageClick}
        >
          {globeGlyph}
        </button>

        <button type="button" className="ds-navigation__menu" aria-label={menuLabel} onClick={onMenuClick}>
          <span className="ds-navigation__menu-bars">{barsGlyph}</span>
          <span className="ds-navigation__menu-avatar">{avatarGlyph}</span>
        </button>
      </div>
    </header>
  );
});
