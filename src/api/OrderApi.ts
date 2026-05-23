/**
 * Order API client.
 * Used to verify checkout flows ended in a real order being created.
 */
import { ApiHelper } from '../utils/ApiHelper';

export interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  items: OrderItem[];
  total: number;
  createdAt: string;
}

export class OrderApi {
  private readonly api: ApiHelper;

  constructor(apiURL: string, token: string) {
    this.api = new ApiHelper({ baseURL: apiURL });
    this.api.setBearer(token);
  }

  async init(): Promise<void> {
    await this.api.init();
  }

  async dispose(): Promise<void> {
    await this.api.dispose();
  }

  async listMyOrders(): Promise<Order[]> {
    return this.api.get<Order[]>('/orders/me');
  }

  async get(orderId: string): Promise<Order> {
    return this.api.get<Order>(`/orders/${orderId}`);
  }

  async cancel(orderId: string): Promise<Order> {
    return this.api.post<Order>(`/orders/${orderId}/cancel`);
  }
}
