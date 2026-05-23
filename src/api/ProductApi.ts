/**
 * Product API client.
 * Useful for seeding test data and verifying state after UI actions.
 */
import { ApiHelper } from '../utils/ApiHelper';

export interface Product {
  id: string;
  name: string;
  price: number;
  sku: string;
  inStock: boolean;
  category?: string;
}

export class ProductApi {
  private readonly api: ApiHelper;

  constructor(apiURL: string, token?: string) {
    this.api = new ApiHelper({ baseURL: apiURL });
    if (token) this.api.setBearer(token);
  }

  async init(): Promise<void> {
    await this.api.init();
  }

  async dispose(): Promise<void> {
    await this.api.dispose();
  }

  async list(params: { category?: string; limit?: number } = {}): Promise<Product[]> {
    return this.api.get<Product[]>('/products', params as Record<string, string | number>);
  }

  async get(productId: string): Promise<Product> {
    return this.api.get<Product>(`/products/${productId}`);
  }

  async search(query: string): Promise<Product[]> {
    return this.api.get<Product[]>('/products/search', { q: query });
  }
}
