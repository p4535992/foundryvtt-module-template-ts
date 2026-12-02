export const MODULE_ID = "foundryvtt-module-template-ts";
export const MODULE_TITLE = "Foundry VTT Module Template TS";
export const MODULE_VERSION = "14.1.0";
export const MODULE_PATH = `modules/${MODULE_ID}`;

export function getModuleVersion() {
  return globalThis.game?.modules?.get(MODULE_ID)?.version ?? MODULE_VERSION;
}

export function translationKey(key: string) {
  return `${MODULE_ID}.${key}`;
}
