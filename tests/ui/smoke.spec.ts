import { test, expect } from './fixtures';

// Read-only checks against the shared public demo: nothing here creates bookings, rooms or messages.

test.describe('Home page', () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.goto();
  });

  test('shows the hero heading and rooms', async ({ homePage }) => {
    await expect(homePage.heading).toContainText('Shady Meadows');
    await expect(homePage.roomCards.first()).toBeVisible();
  });

  test('contact form shows validation errors when empty', async ({ homePage }) => {
    await homePage.submitContactForm();
    await expect(homePage.contactErrors).toContainText(['Name may not be blank']);
  });

  test('Book now opens the reservation page for that room', async ({ homePage, reservationPage, page }) => {
    const [firstRoom] = await homePage.roomTitles();
    await homePage.bookRoom(firstRoom);
    await expect(page).toHaveURL(/\/reservation\/\d+/);
    await expect(reservationPage.roomTitle).toContainText(firstRoom);
  });
});

test.describe('Reservation page', () => {
  test('rejects an empty guest form', async ({ reservationPage }) => {
    await reservationPage.goto(1, '2027-03-01', '2027-03-03');
    await reservationPage.reserve({});
    await expect(reservationPage.errors).toBeVisible();
  });
});

test.describe('Admin', () => {
  test('rejects invalid credentials', async ({ adminLoginPage }) => {
    await adminLoginPage.goto();
    await adminLoginPage.login('wrong', 'wrong');
    await expect(adminLoginPage.errorAlert).toHaveText('Invalid credentials');
  });

  test('logs in and lists rooms', async ({ adminLoginPage, adminRoomsPage, page }) => {
    await adminLoginPage.goto();
    await adminLoginPage.login();
    await expect(page).toHaveURL(/\/admin\/rooms/);
    await expect(adminRoomsPage.roomRows.first()).toBeVisible();
    await expect(adminRoomsPage.logoutButton).toBeVisible();
  });
});
