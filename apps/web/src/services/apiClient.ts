export interface ApiConfig {
  baseUrl: string;
}

const DEFAULT_BASE_URL = import.meta.env.VITE_CONTROL_PLANE_API_URL ?? "http://localhost:4000";

export class ApiClient {
  private readonly baseUrl: string;

  constructor(config: Partial<ApiConfig> = {}) {
    this.baseUrl = (config.baseUrl ?? DEFAULT_BASE_URL).replace(/\/$/, "");
  }

  getBaseUrl(): string {
    return this.baseUrl;
  }

  async get<T>(path: string, signal?: AbortSignal): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal,
    });

    if (!response.ok) {
      throw new Error(`Control Plane API error (${response.status}): ${response.statusText}`);
    }

    return (await response.json()) as T;
  }
}

export const apiClient = new ApiClient();
