import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Card.css";

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
  /** First line of the info block, e.g. "Groveland, California". Semibold 14px. */
  title: string;
  /** Second line of the info block, e.g. "Yosemite National Park". Not rendered when omitted. */
  subtitle?: string;
  /** Third line of the info block, e.g. "Oct 23 - 28". Not rendered when omitted. */
  dates?: string;
  /** Price amount, e.g. "$289". Semibold, in the same paragraph as `priceUnit`. The price line is not rendered when omitted. */
  price?: string;
  /** Price unit, e.g. " night". Regular weight, same paragraph and colour as `price`. */
  priceUnit?: string;
  /** Rating value, e.g. "4.91". The star and the value are not rendered when omitted. */
  rating?: string;
  /** Picture for the media block. Without it the media block shows only its placeholder surface. */
  image?: string;
  /** Accessible name for `image`. Required whenever `image` is given; `""` only for a confirmed decorative picture. */
  alt?: string;
}

/**
 * Original Figma sources for node 238:2550 (variant cardType = "Default Card"), read 2026-12-10.
 * Geometry, size and stroke are kept unchanged. The heart and the dots carry two colors each, so
 * currentColor is not used; every fill and stroke comes from a semantic token in Card.css.
 */
const heartGlyph = (
  <svg className="ds-card__save-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" focusable="false" aria-hidden="true">
    <path d="M7 3C4.239 3 2 5.216 2 7.95C2 10.157 2.875 15.395 11.488 20.69C11.6423 20.7839 11.8194 20.8335 12 20.8335C12.1806 20.8335 12.3577 20.7839 12.512 20.69C21.125 15.395 22 10.157 22 7.95C22 5.216 19.761 3 17 3C14.239 3 12 6 12 6C12 6 9.761 3 7 3Z" />
  </svg>
);

const starGlyph = (
  <svg className="ds-card__rating-star-icon" viewBox="0 0 13.9913 13.3556" fill="none" focusable="false" aria-hidden="true">
    <path d="M6.54356 0.286448C6.72397 -0.0954823 7.26736 -0.0954828 7.44776 0.286447L9.16868 3.92971C9.24156 4.08402 9.38811 4.19049 9.55739 4.21213L13.5541 4.72298C13.9731 4.77654 14.141 5.29333 13.8335 5.58293L10.9004 8.34545C10.7762 8.46245 10.7202 8.63473 10.7519 8.8024L11.5011 12.7614C11.5797 13.1764 11.1401 13.4958 10.7696 13.2929L7.2359 11.3569C7.08623 11.2749 6.90509 11.2749 6.75543 11.3569L3.22172 13.2929C2.85127 13.4958 2.41166 13.1764 2.4902 12.7614L3.23941 8.8024C3.27114 8.63473 3.21517 8.46245 3.09094 8.34545L0.157779 5.58293C-0.149709 5.29333 0.0182067 4.77654 0.437193 4.72298L4.43394 4.21213C4.60321 4.19049 4.74976 4.08402 4.82264 3.92971L6.54356 0.286448Z" />
  </svg>
);

const dotsGlyph = (
  <svg className="ds-card__dots-icon" width="49" height="6" viewBox="0 0 49 6" fill="none" focusable="false" aria-hidden="true">
    <circle className="ds-card__dot-active" cx="3" cy="3" r="3" />
    <circle cx="14" cy="3" r="3" />
    <circle cx="25" cy="3" r="3" />
    <circle cx="36" cy="3" r="3" />
    <circle cx="47" cy="3" r="2" />
  </svg>
);

/**
 * A stay/listing card: photo, location, subtitle, dates, rating and price per night.
 * Figma node 238:2550 sends no hover, pressed, focus or disabled specimen, and the student chose an
 * inert surface, so this part has no click target and no Tab stop of its own. The heart and the dots
 * are decorative in the source and stay decorative here.
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    className,
    title,
    subtitle,
    dates,
    price,
    priceUnit = " night",
    rating,
    image,
    alt,
    ...rest
  },
  ref,
) {
  if (image !== undefined && typeof alt !== "string") {
    throw new Error("Card: alt is required when image is given.");
  }

  const classes = ["ds-card", className].filter(Boolean).join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      <div className="ds-card__media">
        {image !== undefined ? <img className="ds-card__image" src={image} alt={alt} /> : null}
        <span className="ds-card__save">{heartGlyph}</span>
        <span className="ds-card__dots">{dotsGlyph}</span>
      </div>

      <div className="ds-card__body">
        <div className="ds-card__info">
          <p className="ds-card__title">{title}</p>
          {subtitle !== undefined ? <p className="ds-card__subtitle">{subtitle}</p> : null}
          {dates !== undefined ? <p className="ds-card__dates">{dates}</p> : null}
        </div>

        {rating !== undefined ? (
          <div className="ds-card__rating">
            <span className="ds-card__rating-star">{starGlyph}</span>
            <span className="ds-card__rating-value">{rating}</span>
          </div>
        ) : null}
      </div>

      {price !== undefined ? (
        <p className="ds-card__price">
          <span className="ds-card__price-amount">{price}</span>
          <span className="ds-card__price-unit">{priceUnit}</span>
        </p>
      ) : null}
    </div>
  );
});
