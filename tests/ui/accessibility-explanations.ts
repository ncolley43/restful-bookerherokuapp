/**
 * Plain-English explanations of axe-core rules, for readers who are not developers.
 * Rules not listed here fall back to axe's own description.
 */
export interface PlainExplanation {
  /** Short, non-technical name for the problem. */
  title: string;
  /** Who is affected and how. */
  whyItMatters: string;
  /** What needs to change, in everyday terms. */
  howToFix: string;
}

export const PLAIN_EXPLANATIONS: Record<string, PlainExplanation> = {
  'color-contrast': {
    title: 'Text is hard to read because its colour is too close to the background',
    whyItMatters: 'People with low vision or colour blindness, older users, and anyone using a phone in bright sunlight may not be able to read this text.',
    howToFix: 'Make the text darker or the background lighter (or the reverse) so they stand out from each other. Normal text needs a contrast ratio of at least 4.5 to 1; large text needs 3 to 1.',
  },
  'label': {
    title: 'A form field has no label saying what to type in it',
    whyItMatters: 'Blind people using a screen reader hear only "edit text" with no clue what the field is for, so they cannot fill in the form. Placeholder text that disappears when you type is not enough.',
    howToFix: 'Give every field a visible label (for example "Email address") that is linked to the field in the code.',
  },
  'select-name': {
    title: 'A drop-down list has no label saying what it is for',
    whyItMatters: 'Screen reader users hear a list of options with no idea what they are choosing.',
    howToFix: 'Add a visible label (for example "Room type") linked to the drop-down in the code.',
  },
  'link-name': {
    title: 'A link has no text, so nobody can tell where it goes',
    whyItMatters: 'Screen reader users hear only "link" with no destination. This often happens with icon-only links, such as social media icons.',
    howToFix: 'Give the link readable text, or a hidden text label for icon links (for example "Visit us on Facebook").',
  },
  'button-name': {
    title: 'A button has no text, so nobody can tell what it does',
    whyItMatters: 'Screen reader users hear only "button" and cannot tell what will happen if they press it.',
    howToFix: 'Give the button readable text, or a hidden text label for icon buttons (for example "Close").',
  },
  'input-button-name': {
    title: 'A button has no text, so nobody can tell what it does',
    whyItMatters: 'Screen reader users hear only "button" and cannot tell what will happen if they press it.',
    howToFix: 'Give the button a readable value or label.',
  },
  'image-alt': {
    title: 'An image has no text description',
    whyItMatters: 'Blind users cannot see the image and get no description of it. If the image carries information, they miss it.',
    howToFix: 'Add a short description of the image (alt text). If the image is purely decorative, mark it as decorative so it is skipped.',
  },
  'role-img-alt': {
    title: 'An image has no text description',
    whyItMatters: 'Blind users cannot see the image and get no description of it.',
    howToFix: 'Add a short text description of the image.',
  },
  'svg-img-alt': {
    title: 'An icon or graphic has no text description',
    whyItMatters: 'Blind users cannot see the graphic and get no description of it.',
    howToFix: 'Add a short text description, or mark the graphic as decorative if it adds no information.',
  },
  'input-image-alt': {
    title: 'An image used as a button has no text description',
    whyItMatters: 'Screen reader users cannot tell what the button does.',
    howToFix: 'Add text describing what the button does (for example "Search").',
  },
  'html-has-lang': {
    title: 'The page does not say what language it is written in',
    whyItMatters: 'Screen readers may read the page aloud with the wrong accent or pronunciation, making it hard to understand.',
    howToFix: 'Set the page language in the code (for example English).',
  },
  'html-lang-valid': {
    title: 'The page language setting is not a real language code',
    whyItMatters: 'Screen readers may read the page aloud with the wrong pronunciation.',
    howToFix: 'Use a valid language code, such as "en" for English.',
  },
  'valid-lang': {
    title: 'Part of the page has an invalid language setting',
    whyItMatters: 'Screen readers may pronounce that part incorrectly.',
    howToFix: 'Use a valid language code, such as "en" or "fr".',
  },
  'document-title': {
    title: 'The page has no title',
    whyItMatters: 'The browser tab shows no name, and screen reader users cannot tell which page or tab they are on.',
    howToFix: 'Give the page a short, descriptive title.',
  },
  'target-size': {
    title: 'A button or link is too small or too close to others to tap easily',
    whyItMatters: 'People with shaky hands, limited dexterity, or large fingers on a phone may tap the wrong thing.',
    howToFix: 'Make the item at least 24 by 24 pixels, or leave enough space around it.',
  },
  'autocomplete-valid': {
    title: 'A form field has an incorrect autofill setting',
    whyItMatters: 'Browsers cannot fill in details like name or email automatically, which helps people with memory, thinking or motor difficulties.',
    howToFix: 'Use the correct autofill value for the field (for example "email" for an email address).',
  },
  'meta-viewport': {
    title: 'The page stops people from zooming in',
    whyItMatters: 'People with low vision who rely on zooming on phones cannot enlarge the text.',
    howToFix: 'Remove the setting that blocks zooming.',
  },
  'link-in-text-block': {
    title: 'Links inside text can only be spotted by their colour',
    whyItMatters: 'People who are colour blind cannot tell which words are links.',
    howToFix: 'Underline links within text, or make them stand out in a way that does not rely on colour.',
  },
  'bypass': {
    title: 'There is no way to skip straight to the main content',
    whyItMatters: 'Keyboard and screen reader users must step through every menu item on every page before reaching the content.',
    howToFix: 'Add a "Skip to main content" link, or mark up the main page areas so they can be jumped to.',
  },
  'frame-title': {
    title: 'An embedded frame (such as a map or video) has no name',
    whyItMatters: 'Screen reader users cannot tell what the embedded content is.',
    howToFix: 'Give the frame a short title (for example "Map of our location").',
  },
  'aria-hidden-focus': {
    title: 'Something hidden from screen readers can still be reached with the keyboard',
    whyItMatters: 'Keyboard users land on items that screen readers say nothing about, which is confusing.',
    howToFix: 'Either show the item to screen readers or stop it receiving keyboard focus.',
  },
  'nested-interactive': {
    title: 'A clickable item is placed inside another clickable item',
    whyItMatters: 'Screen readers and keyboards may not be able to reach or announce the inner item.',
    howToFix: 'Separate the clickable items so one is not inside the other.',
  },
  'scrollable-region-focusable': {
    title: 'A scrolling area cannot be scrolled with the keyboard',
    whyItMatters: 'People who cannot use a mouse cannot see the hidden content.',
    howToFix: 'Make the scrolling area reachable with the Tab key.',
  },
  'duplicate-id-aria': {
    title: 'Two elements share the same identifier, confusing labels',
    whyItMatters: 'Screen readers may read out the wrong label for a field or control.',
    howToFix: 'Make each identifier on the page unique.',
  },
  'list': {
    title: 'A list is built incorrectly',
    whyItMatters: 'Screen readers may not announce it as a list or say how many items it has.',
    howToFix: 'Fix the list structure in the code.',
  },
  'listitem': {
    title: 'A list item is not inside a list',
    whyItMatters: 'Screen readers may not announce it as part of a list.',
    howToFix: 'Place list items inside a proper list.',
  },
  'aria-required-attr': {
    title: 'A control is missing information screen readers need',
    whyItMatters: 'Screen readers may announce the control wrongly or not at all.',
    howToFix: 'Add the missing accessibility attributes to the control.',
  },
  'aria-valid-attr-value': {
    title: 'A control has invalid accessibility information',
    whyItMatters: 'Screen readers may announce the control wrongly.',
    howToFix: 'Correct the accessibility attribute values in the code.',
  },
  'aria-allowed-attr': {
    title: 'A control uses accessibility settings that do not apply to it',
    whyItMatters: 'Screen readers may announce the control wrongly.',
    howToFix: 'Remove the accessibility attributes that do not belong on this kind of element.',
  },
  'aria-input-field-name': {
    title: 'An input field has no label',
    whyItMatters: 'Screen reader users cannot tell what to enter.',
    howToFix: 'Give the field a label.',
  },
  'aria-command-name': {
    title: 'A button, link or menu item has no name',
    whyItMatters: 'Screen reader users cannot tell what it does.',
    howToFix: 'Give the item readable text or a hidden text label.',
  },
  'td-headers-attr': {
    title: 'A table cell points to headers that do not exist',
    whyItMatters: 'Screen reader users cannot tell which column or row a value belongs to.',
    howToFix: 'Fix the links between table cells and their headers.',
  },
  'th-has-data-cells': {
    title: 'A table header has no data under it',
    whyItMatters: 'Screen reader users may find the table confusing to navigate.',
    howToFix: 'Remove empty headers or fix the table structure.',
  },
  'meta-refresh': {
    title: 'The page reloads or redirects on a timer',
    whyItMatters: 'People who read slowly or use screen readers may lose their place before they finish.',
    howToFix: 'Remove the automatic refresh, or let the user control it.',
  },
  'video-caption': {
    title: 'A video has no captions',
    whyItMatters: 'Deaf and hard-of-hearing people cannot follow what is said.',
    howToFix: 'Add captions to the video.',
  },
};

/** Severity in everyday terms. */
export const PLAIN_IMPACT: Record<string, string> = {
  critical: 'Critical: blocks some people from using this part of the site at all',
  serious: 'Serious: makes this part of the site very difficult for some people',
  moderate: 'Moderate: causes difficulty for some people',
  minor: 'Minor: an annoyance for some people',
};

export interface WcagCriterion {
  name: string;
  /** Page name in the W3C "Understanding WCAG 2.2" guide. */
  slug: string;
}

/** WCAG success criteria that axe and these tests can check, keyed by number. */
export const WCAG_CRITERIA: Record<string, WcagCriterion> = {
  '1.1.1': { name: 'Non-text Content', slug: 'non-text-content' },
  '1.2.2': { name: 'Captions (Prerecorded)', slug: 'captions-prerecorded' },
  '1.3.1': { name: 'Info and Relationships', slug: 'info-and-relationships' },
  '1.3.5': { name: 'Identify Input Purpose', slug: 'identify-input-purpose' },
  '1.4.1': { name: 'Use of Color', slug: 'use-of-color' },
  '1.4.3': { name: 'Contrast (Minimum)', slug: 'contrast-minimum' },
  '1.4.4': { name: 'Resize Text', slug: 'resize-text' },
  '1.4.11': { name: 'Non-text Contrast', slug: 'non-text-contrast' },
  '1.4.12': { name: 'Text Spacing', slug: 'text-spacing' },
  '2.1.1': { name: 'Keyboard', slug: 'keyboard' },
  '2.2.1': { name: 'Timing Adjustable', slug: 'timing-adjustable' },
  '2.2.2': { name: 'Pause, Stop, Hide', slug: 'pause-stop-hide' },
  '2.4.1': { name: 'Bypass Blocks', slug: 'bypass-blocks' },
  '2.4.2': { name: 'Page Titled', slug: 'page-titled' },
  '2.4.4': { name: 'Link Purpose (In Context)', slug: 'link-purpose-in-context' },
  '2.4.7': { name: 'Focus Visible', slug: 'focus-visible' },
  '2.5.8': { name: 'Target Size (Minimum)', slug: 'target-size-minimum' },
  '3.1.1': { name: 'Language of Page', slug: 'language-of-page' },
  '3.1.2': { name: 'Language of Parts', slug: 'language-of-parts' },
  '3.3.2': { name: 'Labels or Instructions', slug: 'labels-or-instructions' },
  '4.1.2': { name: 'Name, Role, Value', slug: 'name-role-value' },
};

/** "1.4.3" -> "1.4.3 Contrast (Minimum) - https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html" */
export function describeCriterion(num: string): string {
  const c = WCAG_CRITERIA[num];
  if (!c) return `${num} - https://www.w3.org/WAI/WCAG22/quickref/`;
  return `${num} ${c.name} - https://www.w3.org/WAI/WCAG22/Understanding/${c.slug}.html`;
}
