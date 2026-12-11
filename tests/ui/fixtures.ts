import { test as base } from '@playwright/test';
import { HomePage } from './page-objects/HomePage';
import { ReservationPage } from './page-objects/ReservationPage';
import { AdminLoginPage } from './page-objects/AdminLoginPage';
import { AdminRoomsPage } from './page-objects/AdminRoomsPage';

type Pages = {
  homePage: HomePage;
  reservationPage: ReservationPage;
  adminLoginPage: AdminLoginPage;
  adminRoomsPage: AdminRoomsPage;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => use(new HomePage(page)),
  reservationPage: async ({ page }, use) => use(new ReservationPage(page)),
  adminLoginPage: async ({ page }, use) => use(new AdminLoginPage(page)),
  adminRoomsPage: async ({ page }, use) => use(new AdminRoomsPage(page)),
});

export { expect } from '@playwright/test';
