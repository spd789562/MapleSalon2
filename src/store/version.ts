import { atom, batched } from 'nanostores';
import { getVersion } from '@tauri-apps/api/app';

const LATEST_RELEASE_URL =
  'https://api.github.com/repos/spd789562/MapleSalon2/releases/latest';
const LATEST_RELEASE_PAGE_URL =
  'https://github.com/spd789562/MapleSalon2/releases/latest';
// 12 hours
const RELEASE_CHECKING_INTERVAL = 1000 * 60 * 60 * 12;

interface GithubReleaseResponse {
  tag_name: string;
  name: string;
  html_url?: string;
}

let latestCheckTime = 0;

export const $currentVersion = atom<string | undefined>(undefined);
export const $latestVersion = atom<string | undefined>(undefined);
export const $latestReleaseUrl = atom(LATEST_RELEASE_PAGE_URL);

export const $hasNewVersion = batched(
  [$currentVersion, $latestVersion],
  (curr, latest) => (latest ? curr !== latest : false),
);

export async function updateCurrentVersion() {
  $currentVersion.set(await getVersion());
}
export async function updateLatestVersion() {
  if (Date.now() - latestCheckTime < RELEASE_CHECKING_INTERVAL) {
    return;
  }
  try {
    const response = (await fetch(LATEST_RELEASE_URL).then((r) =>
      r.json(),
    )) as GithubReleaseResponse;
    const version = response?.tag_name?.split('v')?.[1] || '';
    if (!version) {
      return;
    }
    $latestVersion.set(version);
    if (response?.html_url) {
      $latestReleaseUrl.set(response.html_url);
    }
  } catch (error) {
    console.error(error);
  } finally {
    latestCheckTime = Date.now();
  }
}
