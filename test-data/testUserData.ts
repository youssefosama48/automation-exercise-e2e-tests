export type TestUser = {
  name: string;
  email: string;
  password: string;
  day: string;
  month: string;
  year: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

// Generate a unique email for every test user.
export function generateUniqueEmail(): string {
  return `shopper_${Date.now()}_${Math.random()
    .toString(36)
    .slice(2, 8)}@example.com`;
}

// Create a new test user with unique registration data.
export function createTestUser(): TestUser {
  return {
    name: "Test",
    email: generateUniqueEmail(),
    password: "Test@12345",
    day: "1",
    month: "August",
    year: "2019",
    firstName: "Test",
    lastName: "Shopper",
    company: "company",
    address: "Test Address",
    country: "India",
    state: "Test State",
    city: "Test City",
    zipcode: "12345",
    mobileNumber: "1234567890",
  };
}
