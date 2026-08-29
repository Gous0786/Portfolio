import { Fragment, type ReactNode } from "react";

/**
 * Renders the `**bold**` spans authored in `content.ts` as real `<strong>`
 * elements.
 *
 * Deliberately tiny: this is the only inline markup the content layer
 * supports, and pulling in a markdown parser to bold a few phrases would cost
 * a dependency and a sanitisation question for no gain. Unmatched or stray
 * asterisks are left as literal text rather than swallowed.
 */
export function withEmphasis(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    const isBold = part.length > 4 && part.startsWith("**") && part.endsWith("**");
    // Index is a safe key component here: the split is derived from a static
    // string and the parts are never reordered or filtered.
    const key = `${i}-${part.slice(0, 12)}`;

    return isBold ? (
      <strong key={key} className="font-medium text-fg">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <Fragment key={key}>{part}</Fragment>
    );
  });
}
