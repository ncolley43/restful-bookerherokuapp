import AxeBuilder from '@axe-core/playwright';
import { Page, TestInfo } from '@playwright/test';
import { PLAIN_EXPLANATIONS, PLAIN_IMPACT, describeCriterion } from './accessibility-explanations';

/**
 * axe-core tags covering every automatable WCAG 2.0, 2.1 and 2.2 success criterion
 * at levels A and AA. WCAG 2.2 AA conformance requires all of them, not just "wcag22aa".
 */
export const WCAG_22_AA_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22a', 'wcag22aa'];

type AxeResults = Awaited<ReturnType<AxeBuilder['analyze']>>;
export type AxeViolations = AxeResults['violations'];
type AxeNode = AxeViolations[number]['nodes'][number];

/**
 * Runs axe against the current page (optionally scoped to a selector), attaches a plain-English
 * summary (failed and passed WCAG rules) and the full axe results to the Playwright report,
 * and returns the violations.
 */
export async function scanForWcag22AA(
  page: Page,
  testInfo: TestInfo,
  options: { include?: string; exclude?: string[]; name?: string } = {},
): Promise<AxeViolations> {
  let builder = new AxeBuilder({ page }).withTags(WCAG_22_AA_TAGS);
  if (options.include) builder = builder.include(options.include);
  for (const selector of options.exclude ?? []) builder = builder.exclude(selector);

  const results = await builder.analyze();
  const suffix = options.name ? `-${options.name}` : '';

  await testInfo.attach(`accessibility-summary${suffix}.txt`, {
    body: `${formatViolations(results.violations, page.url())}\n\n${formatCriteriaResults(results)}`,
    contentType: 'text/plain',
  });
  await testInfo.attach(`axe-results${suffix}.json`, {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  });

  return results.violations;
}

/** "wcag143" -> "1.4.3" for each WCAG success-criterion tag on a rule. */
function criterionNumbers(tags: string[]): string[] {
  return tags
    .map(t => /^wcag(\d)(\d)(\d+)$/.exec(t))
    .filter((m): m is RegExpExecArray => m !== null)
    .map(([, a, b, c]) => `${a}.${b}.${c}`);
}

function byCriterion(a: string, b: string): number {
  const [a1, a2, a3] = a.split('.').map(Number);
  const [b1, b2, b3] = b.split('.').map(Number);
  return a1 - b1 || a2 - b2 || a3 - b3;
}

/** WCAG criteria axe checked on this page, split into passed and failed, each linked to the W3C explanation. */
export function formatCriteriaResults(results: AxeResults): string {
  const failed = new Set(results.violations.flatMap(v => criterionNumbers(v.tags)));
  const passed = [...new Set(results.passes.flatMap(p => criterionNumbers(p.tags)))]
    .filter(n => !failed.has(n))
    .sort(byCriterion);

  const lines = ['WCAG 2.2 RULES FAILED ON THIS PAGE'];
  if (failed.size === 0) lines.push('  (none)');
  for (const n of [...failed].sort(byCriterion)) lines.push(`  - ${describeCriterion(n)}`);
  lines.push('', 'WCAG 2.2 RULES CHECKED AND PASSED ON THIS PAGE');
  if (passed.length === 0) lines.push('  (none)');
  for (const n of passed) lines.push(`  - ${describeCriterion(n)}`);
  lines.push('', 'Automated checks cover only part of WCAG 2.2. Rules not listed here still need checking by a person.');
  return lines.join('\n');
}

/** Describe an element the way a person would see it: its text, label or placeholder. */
function describeElement(node: AxeNode): string {
  const html = node.html;
  const attr = (name: string) => new RegExp(`\\s${name}="([^"]*)"`, 'i').exec(html)?.[1];
  const tag = /^<(\w+)/.exec(html)?.[1]?.toLowerCase() ?? 'element';
  const text = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

  const kind: Record<string, string> = {
    a: 'link', button: 'button', input: 'text box', textarea: 'text area', select: 'drop-down list',
    img: 'image', h1: 'heading', h2: 'heading', h3: 'heading', h4: 'heading', p: 'text', label: 'label',
    span: 'text', div: 'section', li: 'list item', td: 'table cell', th: 'table header',
  };
  const what = kind[tag] ?? tag;
  const href = attr('href');

  let description: string;
  if (tag === 'select' && attr('id')) description = `${what} (id "${attr('id')}")`;
  else if (text) description = `${what} "${text.length > 60 ? `${text.slice(0, 57)}...` : text}"`;
  else if (attr('aria-label')) description = `${what} "${attr('aria-label')}"`;
  else if (attr('placeholder')) description = `${what} with placeholder "${attr('placeholder')}"`;
  else if (tag === 'input' && attr('value')) description = `${what} containing "${attr('value')}"`;
  else if (attr('name')) description = `${what} named "${attr('name')}"`;
  else if (href === '#') description = `${what} with no text or destination (probably an icon)`;
  else if (href) description = `${what} to ${href}`;
  else if (attr('id')) description = `${what} (id "${attr('id')}")`;
  else description = what;

  // Contrast problems: say what the colours are and what is needed.
  const contrast = node.any.find(c => c.id === 'color-contrast')?.data as
    | { fgColor?: string; bgColor?: string; contrastRatio?: number; expectedContrastRatio?: string }
    | undefined;
  if (contrast?.contrastRatio) {
    description += ` (text ${contrast.fgColor} on ${contrast.bgColor}: contrast ${contrast.contrastRatio} to 1, needs ${contrast.expectedContrastRatio?.replace(':1', '')} to 1)`;
  }
  return description;
}

/**
 * Plain-English report of the violations, written for non-technical readers,
 * followed by technical details for developers.
 */
export function formatViolations(violations: AxeViolations, url?: string): string {
  if (violations.length === 0) return `No WCAG 2.2 AA accessibility problems found${url ? ` on ${url}` : ''}.`;

  const places = violations.reduce((n, v) => n + v.nodes.length, 0);
  const lines: string[] = [
    `ACCESSIBILITY CHECK FAILED${url ? ` for ${url}` : ''}`,
    '',
    `This page does not meet the WCAG 2.2 AA accessibility standard. ` +
      `${violations.length} type${violations.length === 1 ? '' : 's'} of problem found, ` +
      `in ${places} place${places === 1 ? '' : 's'} on the page.`,
    '',
  ];

  violations.forEach((v, i) => {
    const plain = PLAIN_EXPLANATIONS[v.id];
    lines.push(`${i + 1}. ${plain?.title ?? v.help}`);
    lines.push(`   How serious:     ${PLAIN_IMPACT[v.impact ?? ''] ?? v.impact ?? 'Unknown'}`);
    lines.push(`   Why it matters:  ${plain?.whyItMatters ?? v.description}`);
    if (plain) lines.push(`   How to fix:      ${plain.howToFix}`);
    const criteria = criterionNumbers(v.tags);
    criteria.forEach((n, j) =>
      lines.push(`   ${j === 0 ? `WCAG 2.2 rule${criteria.length === 1 ? ': ' : 's:'}  ` : '                 '}${describeCriterion(n)}`),
    );
    lines.push(`   Found in ${v.nodes.length} place${v.nodes.length === 1 ? '' : 's'}:`);
    for (const node of v.nodes) lines.push(`     - ${describeElement(node)}`);
    lines.push('');
  });

  lines.push('---------------------------------------------');
  lines.push('Technical details (for developers)');
  for (const v of violations) {
    lines.push(`  ${v.id} [${v.impact}]: ${v.help}`);
    lines.push(`    ${v.helpUrl}`);
    for (const node of v.nodes) lines.push(`    - ${node.target.join(' ')}`);
  }

  return lines.join('\n');
}

/** One short plain-English line per problem, so a failing assertion diff stays readable. */
export function summarizeViolations(violations: AxeViolations): string[] {
  return violations.map(v => {
    const title = PLAIN_EXPLANATIONS[v.id]?.title ?? v.help;
    return `${title} (${v.nodes.length} place${v.nodes.length === 1 ? '' : 's'}, ${v.impact})`;
  });
}
