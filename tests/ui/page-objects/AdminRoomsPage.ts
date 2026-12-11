import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export type RoomType = 'Single' | 'Twin' | 'Double' | 'Family' | 'Suite';
export type RoomFeature = 'wifi' | 'tv' | 'radio' | 'refresh' | 'safe' | 'views';

export interface NewRoom {
  roomName: string;
  type?: RoomType;
  accessible?: boolean;
  price: string;
  features?: RoomFeature[];
}

/** Admin rooms dashboard (landing page after login): /admin/rooms */
export class AdminRoomsPage extends BasePage {
  // Admin nav
  readonly roomsLink: Locator;
  readonly reportLink: Locator;
  readonly brandingLink: Locator;
  readonly messagesLink: Locator;
  readonly frontPageLink: Locator;
  readonly logoutButton: Locator;

  // Room list
  readonly roomRows: Locator;

  // Create room form
  readonly roomNameInput: Locator;
  readonly typeSelect: Locator;
  readonly accessibleSelect: Locator;
  readonly priceInput: Locator;
  readonly createButton: Locator;

  constructor(page: Page) {
    super(page);

    this.roomsLink = page.locator('a.nav-link[href="/admin/rooms"]');
    this.reportLink = page.locator('#reportLink');
    this.brandingLink = page.locator('#brandingLink');
    this.messagesLink = page.locator('a.nav-link[href="/admin/message"]');
    this.frontPageLink = page.locator('#frontPageLink');
    this.logoutButton = page.getByRole('button', { name: 'Logout' });

    this.roomRows = page.getByTestId('roomlisting');

    this.roomNameInput = page.getByTestId('roomName');
    this.typeSelect = page.locator('select#type');
    this.accessibleSelect = page.locator('select#accessible');
    this.priceInput = page.locator('#roomPrice');
    this.createButton = page.locator('#createRoom');
  }

  async goto(): Promise<void> {
    await this.open('/admin/rooms');
  }

  featureCheckbox(feature: RoomFeature): Locator {
    return this.page.locator(`#${feature}Checkbox`);
  }

  /** Row whose room number matches, e.g. "101". */
  roomRow(roomName: string): Locator {
    return this.roomRows.filter({ has: this.page.locator(`#roomName${roomName}`) });
  }

  async createRoom(room: NewRoom): Promise<void> {
    await this.roomNameInput.fill(room.roomName);
    if (room.type) await this.typeSelect.selectOption(room.type);
    if (room.accessible !== undefined) await this.accessibleSelect.selectOption(String(room.accessible));
    await this.priceInput.fill(room.price);
    for (const feature of room.features ?? []) await this.featureCheckbox(feature).check();
    await this.createButton.click();
  }

  async deleteRoom(roomName: string): Promise<void> {
    await this.roomRow(roomName).locator('.roomDelete').click();
  }

  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
