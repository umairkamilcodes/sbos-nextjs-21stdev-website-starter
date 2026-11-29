const USER_DATA_COOKIE = 'user_data';

export interface UserData {
  name: string;
  email: string;
  phone: string;
  medium: string;
  timestamp: string;
}

export function getUserDataFromCookie(): UserData | null {
  if (typeof document === 'undefined') return null;

  const cookies = document.cookie.split(';');
  for (const cookie of cookies) {
    const [cookieName, cookieValue] = cookie.trim().split('=');
    if (cookieName === USER_DATA_COOKIE && cookieValue) {
      try {
        return JSON.parse(decodeURIComponent(cookieValue));
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function setUserDataCookie(data: Partial<UserData>): void {
  if (typeof document === 'undefined') return;

  const existingData = getUserDataFromCookie();
  const updatedData: UserData = {
    name: data.name ?? existingData?.name ?? '',
    email: data.email ?? existingData?.email ?? '',
    phone: data.phone ?? existingData?.phone ?? '',
    medium: data.medium ?? existingData?.medium ?? '',
    timestamp: new Date().toISOString(),
  };

  const encodedValue = encodeURIComponent(JSON.stringify(updatedData));
  // Set cookie to expire in 1 year
  const expires = new Date();
  expires.setFullYear(expires.getFullYear() + 1);
  document.cookie = `${USER_DATA_COOKIE}=${encodedValue};expires=${expires.toUTCString()};path=/`;
}
