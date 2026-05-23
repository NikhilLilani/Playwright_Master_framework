/** Shared TS types for the JSON test data files. */

export interface UserData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface ProductData {
  sku: string;
  name: string;
  price: number;
}

export interface UsersFile {
  standard: UserData;
  admin: UserData;
  invalid: Pick<UserData, 'email' | 'password'>;
}

export interface ProductsFile {
  featured: ProductData[];
  outOfStock: ProductData[];
  searchTerms: string[];
}
