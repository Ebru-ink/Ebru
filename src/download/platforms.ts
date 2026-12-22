import { LINKS } from '../links.ts';

// supported download targets
export type Platform = 'android' | 'ios' | 'mac' | 'windows' | 'web';

const env: Record<string, string | undefined> = import.meta.env ?? {};
const url = (key: string) => {
  const value = env[key]?.trim();
  return value && /^https:\/\//.test(value) ? value : null;
};

// store/download urls from env, or null when unavailable
export const LINKS_BY_PLATFORM: Record<Exclude<Platform, 'windows'>, string | null> = {
  // google play testing track url
  android: url('VITE_PLAY_TESTING_URL'),
  // app store url
  ios: url('VITE_APP_STORE_URL'),
  // signed/notarized macos build url
  mac: url('VITE_MAC_DOWNLOAD_URL'),
  web: LINKS.app,
};

const windowsRelease = 'https://github.com/Ebru-ink/Ebru/releases/latest/download';

export const WINDOWS_DOWNLOADS = [
  { architecture: 'x64', href: `${windowsRelease}/ebru-setup-x64.exe` },
  { architecture: 'ARM64', href: `${windowsRelease}/ebru-setup-arm64.exe` },
] as const;

// detect visitor platform to sort it first
export function detect(): Platform {
  const ua = navigator.userAgent;
  const hint = (navigator as Navigator & { userAgentData?: { platform?: string } }).userAgentData?.platform ?? '';
  if (/android/i.test(ua) || /android/i.test(hint)) return 'android';
  // ipados reports macintosh ua; distinguish via touch points
  if (/iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1)) return 'ios';
  if (/mac/i.test(hint) || /macintosh|mac os x/i.test(ua)) return 'mac';
  if (/windows/i.test(hint) || /windows/i.test(ua)) return 'windows';
  return 'web';
}

export const ORDER: Platform[] = ['android', 'ios', 'windows', 'mac', 'web'];
