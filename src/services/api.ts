import { tokenStorage } from '../utils/storage';

const BASE_URL = 'http://test-demo.aemenersol.com';

export interface DashboardResponse {
  chartDonut: DonutSlice[];
  chartbar: BarItem[];
  tableUsers: UserRow[];
}

export interface DonutSlice {
  label?: string;
  title?: string;
  name?: string;
  value: number;
  color?: string;
}

export interface BarItem {
  label?: string;
  title?: string;
  name?: string;
  value: number;
  color?: string;
}

export interface UserRow {
  id?: string | number;
  name?: string;
  fullName?: string;
  fullNameBrowser?: string;
  userName?: string;
  email?: string;
  department?: string;
  role?: string;
  title?: string;
  [key: string]: unknown;
}

async function parseResponse(response: Response): Promise<unknown> {
  const text = await response.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function extractToken(data: unknown, fallbackText?: unknown): string {
  if (typeof data === 'string') return data;
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    const candidates = [
      obj.token,
      obj.accessToken,
      obj.access_token,
      obj.bearerToken,
      obj.jwt,
      (obj.data as Record<string, unknown> | undefined)?.token,
    ];
    for (const c of candidates) {
      if (typeof c === 'string' && c) return c.replace(/^Bearer\s+/i, '');
    }
  }
  if (typeof fallbackText === 'string' && fallbackText) {
    return fallbackText.replace(/^Bearer\s+/i, '');
  }
  throw new APIError(0, 'Login failed: token not found in server response.');
}

export class APIError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'APIError';
    this.status = status;
  }
}

export async function login(username: string, password: string): Promise<string> {
  const response = await fetch(`${BASE_URL}/api/account/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    let detail = 'Login failed.';
    const text = await response.text().catch(() => '');
    if (text) {
      try {
        const parsed = JSON.parse(text);
        detail =
          (parsed && (parsed.message || parsed.title || parsed.error)) || text;
      } catch {
        detail = text;
      }
    }
    throw new APIError(response.status, detail);
  }

  const data = await parseResponse(response);
  const token = extractToken(data, typeof data === 'string' ? data : undefined);
  await tokenStorage.set(token);
  return token;
}

export async function fetchDashboard(): Promise<DashboardResponse> {
  const token = await tokenStorage.get();
  if (!token) throw new APIError(401, 'Not authenticated.');

  const response = await fetch(`${BASE_URL}/api/dashboard`, {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (response.status === 401) {
    throw new APIError(401, 'Session expired. Please sign in again.');
  }
  if (!response.ok) {
    throw new APIError(response.status, 'Failed to load dashboard data.');
  }

  const data = (await parseResponse(response)) as Partial<DashboardResponse> | null;
  return {
    chartDonut: Array.isArray(data?.chartDonut) ? data.chartDonut : [],
    chartbar: Array.isArray(data?.chartbar) ? data.chartbar : [],
    tableUsers: Array.isArray(data?.tableUsers) ? data.tableUsers : [],
  };
}

export function clearToken(): Promise<void> {
  return tokenStorage.clear();
}

function normalizeString(value: unknown): string | undefined {
  return typeof value === 'string' && value.trim().length > 0
    ? value.trim()
    : undefined;
}

function readString(user: UserRow, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const v = normalizeString(user[key]);
    if (v) return v;
  }
  return undefined;
}

export function displayName(user: UserRow): string {
  const firstName = normalizeString(
    user.firstName ?? (user as UserRow & { first_name?: string }).first_name,
  );
  const lastName = normalizeString(
    user.lastName ?? (user as UserRow & { last_name?: string }).last_name,
  );
  const combined =
    firstName || lastName
      ? `${firstName ?? ''} ${lastName ?? ''}`.trim()
      : undefined;

  return (
    combined ??
    readString(user, 'name', 'fullName', 'fullNameBrowser', 'displayName') ??
    readString(user, 'userName', 'username', 'email') ??
    'Unknown'
  );
}

export function displayDepartment(user: UserRow): string {
  return (
    readString(user, 'department', 'division', 'team') ??
    readString(user, 'title') ??
    'Department'
  );
}

export function displayRole(user: UserRow): string {
  return readString(user, 'role', 'position', 'jobTitle', 'title') ?? 'Role';
}

export function displayEmail(user: UserRow): string | null {
  return readString(user, 'email', 'emailAddress') ?? null;
}

export function displayPhone(user: UserRow): string | null {
  return readString(user, 'phone', 'phoneNumber', 'mobile') ?? null;
}