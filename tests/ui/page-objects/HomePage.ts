import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export interface ContactDetails {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

/** Public front page: https://automationintesting.online/ */
export class HomePage extends BasePage {
  // Header / nav
  readonly brand: Locator;
  readonly navRooms: Locator;
  readonly navBooking: Locator;
  readonly navContact: Locator;
  readonly navAdmin: Locator;

  // Hero
  readonly heading: Locator;
  readonly bookNowButton: Locator;

  // Availability search
  readonly bookingSection: Locator;
  readonly checkInInput: Locator;
  readonly checkOutInput: Locator;
  readonly checkAvailabilityButton: Locator;

  // Rooms
  readonly roomsSection: Locator;
  readonly roomCards: Locator;

  // Contact form
  readonly contactSection: Locator;
  readonly contactName: Locator;
  readonly contactEmail: Locator;
  readonly contactPhone: Locator;
  readonly contactSubject: Locator;
  readonly contactMessage: Locator;
  readonly contactSubmit: Locator;
  readonly contactErrors: Locator;
  readonly contactSuccessHeading: Locator;

  constructor(page: Page) {
    super(page);

    this.brand = page.locator('a.navbar-brand');
    this.navRooms = page.locator('a.nav-link[href="/#rooms"]');
    this.navBooking = page.locator('a.nav-link[href="/#booking"]');
    this.navContact = page.locator('a.nav-link[href="/#contact"]');
    this.navAdmin = page.locator('a.nav-link[href="/admin"]');

    this.heading = page.getByRole('heading', { level: 1 });
    this.bookNowButton = page.getByRole('link', { name: 'Book Now' });

    this.bookingSection = page.locator('section#booking');
    this.checkInInput = this.bookingSection.locator('input.form-control').nth(0);
    this.checkOutInput = this.bookingSection.locator('input.form-control').nth(1);
    this.checkAvailabilityButton = this.bookingSection.getByRole('button', { name: 'Check Availability' });

    this.roomsSection = page.locator('section#rooms');
    this.roomCards = this.roomsSection.locator('.room-card');

    this.contactSection = page.locator('section#contact');
    this.contactName = page.getByTestId('ContactName');
    this.contactEmail = page.getByTestId('ContactEmail');
    this.contactPhone = page.getByTestId('ContactPhone');
    this.contactSubject = page.getByTestId('ContactSubject');
    this.contactMessage = page.getByTestId('ContactDescription');
    this.contactSubmit = this.contactSection.getByRole('button', { name: 'Submit' });
    this.contactErrors = this.contactSection.locator('.alert-danger p');
    this.contactSuccessHeading = this.contactSection.getByRole('heading', { name: /Thanks for getting in touch/ });
  }

  async goto(): Promise<void> {
    await this.open('/');
  }

  /** Room card by its title, e.g. "Single", "Double", "Suite". */
  roomCard(roomType: string): Locator {
    return this.roomCards.filter({ has: this.page.getByRole('heading', { name: roomType, exact: true }) });
  }

  async roomTitles(): Promise<string[]> {
    await this.roomCards.first().waitFor();
    return this.roomCards.locator('.card-title').allInnerTexts();
  }

  async bookRoom(roomType: string): Promise<void> {
    await this.roomCard(roomType).getByRole('link', { name: 'Book now' }).click();
  }

  async checkAvailability(checkIn: string, checkOut: string): Promise<void> {
    await this.checkInInput.fill(checkIn);
    await this.checkOutInput.fill(checkOut);
    await this.checkAvailabilityButton.click();
  }

  async fillContactForm(details: Partial<ContactDetails>): Promise<void> {
    if (details.name !== undefined) await this.contactName.fill(details.name);
    if (details.email !== undefined) await this.contactEmail.fill(details.email);
    if (details.phone !== undefined) await this.contactPhone.fill(details.phone);
    if (details.subject !== undefined) await this.contactSubject.fill(details.subject);
    if (details.message !== undefined) await this.contactMessage.fill(details.message);
  }

  async submitContactForm(details: Partial<ContactDetails> = {}): Promise<void> {
    await this.fillContactForm(details);
    await this.contactSubmit.click();
  }
}
