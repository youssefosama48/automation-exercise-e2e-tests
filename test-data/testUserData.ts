export type TestUser = {
  password: string;
  day: string;
  month: string;
  year: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

export const testUser: TestUser = {
  password: "Test@12345",
  day: "01",
  month: "03",
  year: "2026",
  firstName: "Test",
  lastName: "Shopper",
  address: "Test Address",
  country: "India",
  state: "Test State",
  city: "Test City",
  zipcode: "12345",
  mobileNumber: "1234567890",
};
