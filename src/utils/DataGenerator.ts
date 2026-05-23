/**
 * Test data generator — thin wrapper around @faker-js/faker so the rest of
 * the codebase can swap implementations later without touching tests.
 */
import { faker } from '@faker-js/faker';

export class DataGenerator {
  /** Set the seed for reproducible data across runs. */
  static seed(value: number): void {
    faker.seed(value);
  }

  static email(prefix = 'qa'): string {
    return `${prefix}.${Date.now()}.${faker.string.alphanumeric(6).toLowerCase()}@example.com`;
  }

  static password(length = 14): string {
    // Mix of upper/lower/digits/symbol — meets most password policies.
    return (
      faker.string.alpha({ length: Math.max(length - 4, 4), casing: 'mixed' }) +
      faker.string.numeric(2) +
      '!A1'
    );
  }

  static fullName(): { first: string; last: string; full: string } {
    const first = faker.person.firstName();
    const last = faker.person.lastName();
    return { first, last, full: `${first} ${last}` };
  }

  static phone(): string {
    return faker.phone.number({ style: 'national' });
  }

  static address(): {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  } {
    return {
      street: faker.location.streetAddress(),
      city: faker.location.city(),
      state: faker.location.state({ abbreviated: true }),
      zip: faker.location.zipCode(),
      country: faker.location.country(),
    };
  }

  static productName(): string {
    return `${faker.commerce.productAdjective()} ${faker.commerce.product()}`;
  }

  static price(min = 5, max = 500): number {
    return Number(faker.commerce.price({ min, max, dec: 2 }));
  }

  static uuid(): string {
    return faker.string.uuid();
  }
}
