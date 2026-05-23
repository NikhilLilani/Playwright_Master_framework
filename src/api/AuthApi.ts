/**
 * Authentication API client.
 * Used to bypass the UI login flow in tests that don't need to exercise login.
 */
import { ApiHelper } from '../utils/ApiHelper';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refresh_token?: string;
  user: { id: string; email: string; name?: string };
}

export class AuthApi {
  private readonly api: ApiHelper;

  constructor(apiURL: string) {
    this.api = new ApiHelper({ baseURL: apiURL });
  }

  async init(): Promise<void> {
    await this.api.init();
  }

  async dispose(): Promise<void> {
    await this.api.dispose();
  }

  /** POST /auth/login — returns auth tokens. */
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.api.post<LoginResponse>('/auth/login', credentials);
  }

  /** POST /auth/logout — revokes the current session. */
  async logout(token: string): Promise<void> {
    this.api.setBearer(token);
    await this.api.post('/auth/logout');
  }

  /** GET /auth/me — fetches the current user. */
  async getMe(token: string): Promise<LoginResponse['user']> {
    this.api.setBearer(token);
    return this.api.get<LoginResponse['user']>('/auth/me');
  }
}
