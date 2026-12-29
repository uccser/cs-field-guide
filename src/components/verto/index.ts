// The components the content's MDX uses. They stand in for the Django site's
// Verto tags, whose templates they follow.

import ButtonLink from "./ButtonLink.astro";
import Figure from "./Figure.astro";
import GlossaryLink from "./GlossaryLink.astro";
import Interactive from "./Interactive.astro";
import Link from "./Link.astro";
import Panel from "./Panel.astro";
import Quote from "./Quote.astro";
import Video from "./Video.astro";

export const components = {
  a: Link,
  ButtonLink,
  Figure,
  GlossaryLink,
  Interactive,
  Panel,
  Quote,
  Video,
};
