/* @ds-generated a9f08fe76705c5ab — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (0:5400)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
/* Hand-written for the real source node 238:2550 (approved plan
   docs/plans/components/Card.md, revision 2). The generator still points at the sample node
   0:5400, so `pnpm ds:gen` reports a conflict on this file and keeps it.

   The Figma component exposes only the variant property cardType ("Default Card" is the single
   variant in scope); its text layers are static text with no exposed component property, so no
   Figma prop maps onto the code props. The example shows the real CardProps with the source
   copy from 238:2550. `priceUnit` keeps its default " night"; the design has no photo, so no
   `image` is invented here. */
import figma from "@figma/code-connect";
import { Card } from "./Card";

figma.connect(Card, "https://www.figma.com/design/FNAQobisu71Q9FhrJ1kVnu/26121548D?node-id=238-2550", {
  props: {},
  example: () => (
    <Card
      title="Groveland, California"
      subtitle="Yosemite National Park"
      dates="Oct 23 - 28"
      price="$289"
      rating="4.91"
    />
  ),
});
