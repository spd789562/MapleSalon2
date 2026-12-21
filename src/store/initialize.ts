import { invoke } from '@tauri-apps/api/core';
import { getCurrentWebview } from '@tauri-apps/api/webview';
import { openUrl } from '@tauri-apps/plugin-opener';

import type { AppTranslator } from '@/context/i18n';

import { atom } from 'nanostores';

import { $apiHost, $isInitialized } from '@/store/const';
import { initializeSavedCharacter } from '@/store/characterDrawer';
import {
  initializeSavedFileSelectHistory,
  appendPathToHistory,
  getLastSelectedPath,
  setLastSelectedPath,
} from '@/store/fileSelectHistory';
import {
  initializeSavedSetting,
  $clearCacheWhenLoad,
} from '@/store/settingDialog';
import { initializeSavedEquipmentHistory } from '@/store/equipHistory';
import { initializeSavedEquipmentFavorite } from '@/store/equipFavorite';
import { prepareAndFetchEquipStrings } from '@/store/string';
import { initialGlobalRenderer } from '@/store/renderer';
import {
  initialUserUploadedSceneImages,
  refreshUploadSceneLocalStorage,
} from '@/store/scene';

import { toaster } from '@/components/GlobalToast';
import { nextTick, sleep } from '@/utils/eventLoop';
import {
  $currentVersion,
  $latestReleaseUrl,
  $latestVersion,
  updateCurrentVersion,
  updateLatestVersion,
} from '@/store/version';

export enum InitLoadProgress {
  SaveFile = 'save_file',
  InitWz = 'init_wz',
  InitString = 'init_string',
  InitItem = 'init_item',
  Done = 'done',
}

export const $isWzLoading = atom(false);
export const $initLoadProgress = atom<InitLoadProgress | undefined>();

export function initialWzBase(path: string) {
  return invoke<number>('init', { path });
}

export function getServerInfo() {
  return invoke<{
    url: string;
    is_initialized: boolean;
    is_load_items: boolean;
  }>('get_server_url');
}

let hasNotifiedNewRelease = false;

function notifyNewRelease(t: AppTranslator) {
  if (hasNotifiedNewRelease) {
    return;
  }
  return checkNewRelease(t);
}

async function checkNewRelease(t: AppTranslator) {
  try {
    await Promise.all([updateCurrentVersion(), updateLatestVersion()]);
  } catch (error) {
    console.error(error);
    return;
  }
  const current = $currentVersion.get();
  const latest = $latestVersion.get();
  if (!current || !latest || current === latest) {
    return;
  }
  hasNotifiedNewRelease = true;
  const url = $latestReleaseUrl.get();
  toaster.info({
    title: t('initial.newReleaseTitle'),
    description: t('initial.newReleaseDesc', { version: latest }),
    duration: Number.POSITIVE_INFINITY,
    action: {
      label: t('initial.newReleaseLink'),
      onClick() {
        openUrl(url).catch(console.error);
      },
    },
  });
}

export async function initApp(t: AppTranslator) {
  notifyNewRelease(t);
  $isWzLoading.set(true);
  $initLoadProgress.set(InitLoadProgress.SaveFile);
  await nextTick();
  try {
    await initializeSavedCharacter();
    await initializeSavedFileSelectHistory();
    await initializeSavedSetting();
    await initializeSavedEquipmentHistory();
    await initializeSavedEquipmentFavorite();
    initialUserUploadedSceneImages();
  } catch (_) {
    toaster.error({
      title: t('error.initTitle'),
      description: t('error.initDescPermission'),
      duration: 20000,
    });
    $isWzLoading.set(false);
    return;
  }
  /* this should infailable */
  const { url, is_initialized } = await getServerInfo();

  $apiHost.set(url);

  if (is_initialized) {
    await initStringAndRenderer(t);
    $isInitialized.set(is_initialized);
  }

  $initLoadProgress.set(undefined);
  $isWzLoading.set(false);
  console.info('API host:', url);
}

export async function initByWzBase(path: string, t: AppTranslator) {
  $isWzLoading.set(true);
  $initLoadProgress.set(InitLoadProgress.InitWz);
  await nextTick();
  let version = 0;

  let is_loaded = false;

  sleep(10000).then(() => {
    if (!is_loaded) {
      toaster.create({
        title: t('initial.loadLongHint'),
      });
    }
  });

  try {
    version = await initialWzBase(path);
  } catch (e) {
    let message = t('error.unknownError');
    if (e instanceof Error) {
      message = e.message;
    }
    toaster.error({
      title: t('error.initBaseWzTitle'),
      description: t('error.message', { text: message }) as string,
    });
    $isWzLoading.set(false);
    return false;
  } finally {
    is_loaded = true;
  }

  const pathHash = `${path}#${version}`;
  const lastPath = await getLastSelectedPath();
  let isNeedClearCache = $clearCacheWhenLoad.get();
  if (lastPath !== pathHash) {
    await setLastSelectedPath(pathHash);
    isNeedClearCache = !!lastPath;
  }
  if (isNeedClearCache) {
    await getCurrentWebview().clearAllBrowsingData();
    refreshUploadSceneLocalStorage(); // prevent user uploaded image been cleared
  }

  const isSuccess = await initStringAndRenderer(t);

  if (!isSuccess) {
    $isWzLoading.set(false);
    return false;
  }

  $isInitialized.set(true);

  await appendPathToHistory(path);

  $isWzLoading.set(false);
  return true;
}

export async function initStringAndRenderer(t: AppTranslator) {
  try {
    await prepareAndFetchEquipStrings();
  } catch (_) {
    toaster.error({
      title: t('error.initTitle'),
      description: t('error.initEquipError'),
    });
    return false;
  }

  $initLoadProgress.set(InitLoadProgress.Done);
  await nextTick();

  try {
    await initialGlobalRenderer();
  } catch (_) {
    toaster.error({
      title: t('error.initTitle'),
      description: t('error.initRendererError'),
    });
    return false;
  }
  return true;
}
