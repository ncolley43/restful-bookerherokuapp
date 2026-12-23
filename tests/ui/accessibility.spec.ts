import { test, expect } from './fixtures';
import { formatViolations, scanForWcag22AA, summarizeViolations } from './accessibility';
import { describeCriterion } from './accessibility-explanations';

/*
 * Automated WCAG 2.2 AA checks (axe-core). Automated tools catch roughly a third to a half
 * of WCAG issues; passing these does not on its own prove conformance. Manual review is
 * still needed for things like meaningful alt text, focus order, and 2.4.11 Focus Not Obscured.
 *
 * Read-only against the shared public demo: nothing here creates bookings, rooms or messages.
 */

test.describe('Accessibility: WCAG 2.2 AA', () => {
  test.describe('Public pages', () => {
    test('home page', async ({ homePage, page }, testInfo) => {
      await homePage.goto();
      await homePage.roomCards.first().waitFor();

      const violations = await scanForWcag22AA(page, testInfo);
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });

    test('home page contact form with validation errors', async ({ homePage, page }, testInfo) => {
      await homePage.goto();
      await homePage.submitContactForm();
      await homePage.contactErrors.first().waitFor();

      const violations = await scanForWcag22AA(page, testInfo, { include: 'section#contact' });
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });

    test('reservation page', async ({ reservationPage, page }, testInfo) => {
      await reservationPage.goto(1, '2027-03-01', '2027-03-03');
      await reservationPage.calendar.waitFor();

      const violations = await scanForWcag22AA(page, testInfo);
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });

    test('reservation guest form with validation errors', async ({ reservationPage, page }, testInfo) => {
      await reservationPage.goto(1, '2027-03-01', '2027-03-03');
      await reservationPage.reserve({});
      await reservationPage.errors.waitFor();

      const violations = await scanForWcag22AA(page, testInfo);
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });
  });

  test.describe('Admin pages', () => {
    test('login page', async ({ adminLoginPage, page }, testInfo) => {
      await adminLoginPage.goto();
      await adminLoginPage.loginButton.waitFor();

      const violations = await scanForWcag22AA(page, testInfo);
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });

    test('login page with invalid credentials error', async ({ adminLoginPage, page }, testInfo) => {
      await adminLoginPage.goto();
      await adminLoginPage.login('wrong', 'wrong');
      await adminLoginPage.errorAlert.waitFor();

      const violations = await scanForWcag22AA(page, testInfo);
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });

    test('rooms dashboard', async ({ adminLoginPage, adminRoomsPage, page }, testInfo) => {
      await adminLoginPage.goto();
      await adminLoginPage.login();
      await adminRoomsPage.roomRows.first().waitFor();

      const violations = await scanForWcag22AA(page, testInfo);
      expect(summarizeViolations(violations), formatViolations(violations, page.url())).toEqual([]);
    });
  });

  test.describe('Keyboard (SC 2.1.1, 2.4.7)', () => {
    test('admin login can be completed with the keyboard alone', async ({ adminLoginPage, page }) => {
      const failure = (step: string) =>
        `ACCESSIBILITY CHECK FAILED: the admin login cannot be completed using only a keyboard (${step}).\n` +
        `Why it matters: people who cannot use a mouse (for example because of tremors, paralysis or blindness) ` +
        `rely on the Tab and Enter keys to move around and submit forms.\n` +
        `WCAG 2.2 rule: ${describeCriterion('2.1.1')}`;

      await adminLoginPage.goto();
      await adminLoginPage.username.focus();
      await page.keyboard.type('wrong');
      await page.keyboard.press('Tab');
      await expect(adminLoginPage.password, failure('pressing Tab from the username box did not move to the password box')).toBeFocused();
      await page.keyboard.type('wrong');
      await page.keyboard.press('Enter');
      await expect(adminLoginPage.errorAlert, failure('pressing Enter did not submit the form')).toHaveText('Invalid credentials');
    });

    test('focused controls show a visible focus indicator', async ({ adminLoginPage, page }) => {
      await adminLoginPage.goto();
      const controls = [
        { name: 'username box', locator: adminLoginPage.username },
        { name: 'password box', locator: adminLoginPage.password },
        { name: 'Login button', locator: adminLoginPage.loginButton },
      ];
      for (const { name, locator } of controls) {
        await locator.focus();
        const visible = await locator.evaluate(el => {
          const s = getComputedStyle(el);
          return (s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0) || s.boxShadow !== 'none';
        });
        expect(
          visible,
          `ACCESSIBILITY CHECK FAILED: the ${name} on the admin login page shows no outline or highlight when selected with the keyboard.\n` +
            `Why it matters: keyboard users cannot see where they are on the page, so they cannot tell what they are typing into or pressing.\n` +
            `How to fix: show a clear outline or highlight around a control when it has keyboard focus.\n` +
            `WCAG 2.2 rule: ${describeCriterion('2.4.7')}`,
        ).toBe(true);
      }
    });
  });
});
