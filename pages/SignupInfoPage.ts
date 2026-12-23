import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { TestUser } from "../test-data/testUserData";

export class SignupInfoPage extends BasePage {
  // Page URL
  public readonly url = "/signup";

  // Locators
  public readonly accountInfoHeading: Locator = this.page.getByText(
    "Enter Account Information",
  );

  public readonly titleMr: Locator = this.page.locator('[value="Mr"]');

  public readonly titleMrs: Locator = this.page.locator('[value="Mrs"]');

  public readonly passwordInput: Locator = this.page.locator(
    '[data-qa="password"]',
  );

  public readonly daysDropdown: Locator = this.page.locator('[data-qa="days"]');

  public readonly monthsDropdown: Locator =
    this.page.locator('[data-qa="months"]');

  public readonly yearsDropdown: Locator =
    this.page.locator('[data-qa="years"]');

  public readonly newsletterCheckbox: Locator = this.page.getByLabel(
    "Sign up for our newsletter!",
  );

  public readonly specialOffersCheckbox: Locator = this.page.getByLabel(
    "Receive special offers from our partners!",
  );

  public readonly addressInfoHeading: Locator = this.page.getByText(
    "Address Information",
  );

  public readonly firstNameInput: Locator = this.page.locator(
    '[data-qa="first_name"]',
  );

  public readonly lastNameInput: Locator = this.page.locator(
    '[data-qa="last_name"]',
  );

  public readonly companyInput: Locator = this.page.locator(
    '[data-qa="company"]',
  );

  public readonly addressInput: Locator = this.page.locator('[id="address1"]');

  public readonly countryDropdown: Locator = this.page.locator(
    '[data-qa="country"]',
  );

  public readonly stateInput: Locator = this.page.locator('[data-qa="state"]');

  public readonly cityInput: Locator = this.page.locator('[data-qa="city"]');

  public readonly zipcodeInput: Locator = this.page.locator(
    '[data-qa="zipcode"]',
  );

  public readonly mobileNumberInput: Locator = this.page.locator(
    '[data-qa="mobile_number"]',
  );
  public readonly createAccountButton: Locator = this.page.locator(
    '[data-qa="create-account"]',
  );

 

  // Actions
  async checkTitleRadioButton() {
    await this.titleMr.check();
  }

  async fillPassword(pass: string): Promise<void> {
    await this.passwordInput.fill(pass);
  }

  async selectDay(day: string): Promise<void> {
    await this.daysDropdown.selectOption(day);
  }

  async selectMonth(month: string): Promise<void> {
    await this.monthsDropdown.selectOption({ label: month });
  }

  async selectYear(year: string): Promise<void> {
    await this.yearsDropdown.selectOption({ label: year });
  }

  async checkNewsLetterCheckbox(): Promise<void> {
    await this.newsletterCheckbox.check();
  }

  async checkSpecialOffersCheckbox(): Promise<void> {
    await this.specialOffersCheckbox.check();
  }

  async fillAddressFirstName(fname: string): Promise<void> {
    await this.firstNameInput.fill(fname);
  }

  async fillAddressLastName(lname: string): Promise<void> {
    await this.lastNameInput.fill(lname);
  }

  async fillCompany(companyName: string): Promise<void> {
    await this.companyInput.fill(companyName);
  }

  async fillAddress(address: string): Promise<void> {
    await this.addressInput.fill(address);
  }

  async selectCountry(country: string): Promise<void> {
    await this.countryDropdown.selectOption(country);
  }

  async fillState(state: string): Promise<void> {
    await this.stateInput.fill(state);
  }

  async fillCity(city: string): Promise<void> {
    await this.cityInput.fill(city);
  }

  async fillZipcode(zipcode: string): Promise<void> {
    await this.zipcodeInput.fill(zipcode);
  }

  async fillMobileNumber(mobile: string): Promise<void> {
    await this.mobileNumberInput.fill(mobile);
  }

  async createNewAccount(testUser: TestUser): Promise<void> {
    await this.checkTitleRadioButton();
    await this.fillPassword(testUser.password);
    await this.selectDay(testUser.day);
    await this.selectMonth(testUser.month);
    await this.selectYear(testUser.year);
    await this.checkNewsLetterCheckbox();
    await this.checkSpecialOffersCheckbox();
    await this.fillAddressFirstName(testUser.firstName);
    await this.fillAddressLastName(testUser.lastName);
    await this.fillCompany(testUser.company);
    await this.fillAddress(testUser.address);
    await this.selectCountry(testUser.country);
    await this.fillState(testUser.state);
    await this.fillCity(testUser.city);
    await this.fillZipcode(testUser.zipcode);
    await this.fillMobileNumber(testUser.mobileNumber);
    await this.createAccountButton.click();
  }
}
