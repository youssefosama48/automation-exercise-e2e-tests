import { type Locator, type Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { TestUser } from "../test-data/testUserData";

export class SignupInfoPage extends BasePage {
  // Page URL
  public readonly url = "/signup";

  // Locators
  public readonly accountInfoHeading: Locator;
  public readonly titleMr: Locator;
  public readonly titleMrs: Locator;
  public readonly passwordInput: Locator;
  public readonly daysDropdown: Locator;
  public readonly monthsDropdown: Locator;
  public readonly yearsDropdown: Locator;
  public readonly newsletterCheckbox: Locator;
  public readonly specialOffersCheckbox: Locator;
  public readonly addressInfoHeading: Locator;
  public readonly firstNameInput: Locator;
  public readonly lastNameInput: Locator;
  public readonly companyInput: Locator;
  public readonly addressInput: Locator;
  public readonly countryDropdown: Locator;
  public readonly stateInput: Locator;
  public readonly cityInput: Locator;
  public readonly zipcodeInput: Locator;
  public readonly mobileNumberInput: Locator;
  public readonly createAccountButton: Locator;

  constructor(page: Page) {
    super(page);

    this.accountInfoHeading = this.page.getByText("Enter Account Information");
    this.titleMr = this.page.locator('[value="Mr"]');
    this.titleMrs = this.page.locator('[value="Mrs"]');
    this.passwordInput = this.page.locator('[data-qa="password"]');
    this.daysDropdown = this.page.locator('[data-qa="days"]');
    this.monthsDropdown = this.page.locator('[data-qa="months"]');
    this.yearsDropdown = this.page.locator('[data-qa="years"]');
    this.newsletterCheckbox = this.page.getByLabel(
      "Sign up for our newsletter!",
    );
    this.specialOffersCheckbox = this.page.getByLabel(
      "Receive special offers from our partners!",
    );
    this.addressInfoHeading = this.page.getByText("Address Information");
    this.firstNameInput = this.page.locator('[data-qa="first_name"]');
    this.lastNameInput = this.page.locator('[data-qa="last_name"]');
    this.companyInput = this.page.locator('[data-qa="company"]');
    this.addressInput = this.page.locator('[id="address1"]');
    this.countryDropdown = this.page.locator('[data-qa="country"]');
    this.stateInput = this.page.locator('[data-qa="state"]');
    this.cityInput = this.page.locator('[data-qa="city"]');
    this.zipcodeInput = this.page.locator('[data-qa="zipcode"]');
    this.mobileNumberInput = this.page.locator('[data-qa="mobile_number"]');
    this.createAccountButton = this.page.locator('[data-qa="create-account"]');
  }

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
