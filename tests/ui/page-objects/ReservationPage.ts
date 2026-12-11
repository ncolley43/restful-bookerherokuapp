import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface GuestDetails {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
}

/** Room booking page: /reservation/{roomId}?checkin=YYYY-MM-DD&checkout=YYYY-MM-DD */
export class ReservationPage extends BasePage {
  readonly roomTitle: Locator;
  readonly calendar: Locator;
  readonly calendarNext: Locator;
  readonly calendarBack: Locator;
  readonly calendarToday: Locator;

  /** First click reveals the guest form; second click submits it. */
  readonly reserveNowButton: Locator;
  readonly cancelButton: Locator;

  readonly firstname: Locator;
  readonly lastname: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly errors: Locator;
  readonly similarRooms: Locator;

  constructor(page: Page) {
    super(page);

    this.roomTitle = page.getByRole('heading', { level: 1 });
    this.calendar = page.locator('.rbc-calendar');
    this.calendarNext = this.calendar.getByRole('button', { name: 'Next' });
    this.calendarBack = this.calendar.getByRole('button', { name: 'Back' });
    this.calendarToday = this.calendar.getByRole('button', { name: 'Today' });

    this.reserveNowButton = page.getByRole('button', { name: 'Reserve Now' });
    this.cancelButton = page.getByRole('button', { name: 'Cancel' });

    this.firstname = page.locator('input[name="firstname"]');
    this.lastname = page.locator('input[name="lastname"]');
    this.email = page.locator('input[name="email"]');
    this.phone = page.locator('input[name="phone"]');
    this.errors = page.locator('.alert-danger');
    this.similarRooms = page.getByRole('link', { name: 'View Details' });
  }

  async goto(roomId: number, checkin: string, checkout: string): Promise<void> {
    await this.open(`/reservation/${roomId}?checkin=${checkin}&checkout=${checkout}`);
  }

  async openGuestForm(): Promise<void> {
    await this.reserveNowButton.click();
    await this.firstname.waitFor();
  }

  async fillGuestDetails(guest: Partial<GuestDetails>): Promise<void> {
    if (guest.firstname !== undefined) await this.firstname.fill(guest.firstname);
    if (guest.lastname !== undefined) await this.lastname.fill(guest.lastname);
    if (guest.email !== undefined) await this.email.fill(guest.email);
    if (guest.phone !== undefined) await this.phone.fill(guest.phone);
  }

  /** Opens the guest form if needed, fills it and submits. */
  async reserve(guest: Partial<GuestDetails>): Promise<void> {
    if (!(await this.firstname.isVisible())) await this.openGuestForm();
    await this.fillGuestDetails(guest);
    await this.reserveNowButton.click();
  }
}
