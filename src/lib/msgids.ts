/**
 * Marks a string that is translated later, where `t()` is called with a
 * variable (gettext's `gettext_noop`), so scripts/extract-strings.ts finds it.
 */
export const msg = <T extends string>(msgid: T) => msgid;
