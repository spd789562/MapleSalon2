import { template } from '@solid-primitives/i18n';

export const dict = {
  selectWzTitle: '選擇需載入的 Base.wz 檔案',
  selectNewFile: '選擇新檔',
  wzPositionTip:
    'Base.wz 通常存在於 {楓之谷資料夾路徑}/Data/Base/Base.wz，注意此檔案僅為遊戲資料進入點，仍需足夠完整的遊戲檔案才可正常使用本應用',
  loadNewBaseWz: '載入新 Base.wz',

  loadProgressSaveFile: '初始化並載入存檔...',
  loadProgressInitWz: '解析 wz 檔案...',
  loadProgressInitString: '預處理裝備資料...',
  loadProgressInitItem: '預處理椅子資料...',
  loadProgressDone: '即將完成',
  loadLongHint: '新版本檔案需要較長時間處理，請稍候...',

  loadOption: '載入選項',
  clearCache: '清除快取',
  clearCacheTip:
    '於載入資料前清除快取，可避免版本切換或程式升級時未獲取資料的問題',

  historyTitle: '歷史紀錄',
  emptyHistoryText: '尚無選擇紀錄',
  historyPathTitle: '路徑',

  openPathTip: '開啟此路徑',
  fileOrPathNotExist: '檔案或路徑已不存在',
  openPathError: '開啟路徑時發生錯誤',

  loadExistBaseWz: '載入',

  removeHistory: '刪除此紀錄',

  newReleaseTitle: '發現新版本',
  newReleaseDesc: template<{ version: string }>(
    '版本 {{version}} 已發布，可前往下載頁面更新。',
  ),
  newReleaseLink: '開啟下載頁面',
};
