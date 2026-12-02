import { moduleApi } from "../api.ts";
import { HandlebarsHelpers } from "../handlebars-helpers.ts";
import { registerModuleApi } from "../module-registry.ts";
import { registerSettings } from "../settings.ts";
import { registerSocketHandlers } from "../socket/handlers.ts";

export function onInit() {
  registerModuleApi(moduleApi);
  registerSettings();
  HandlebarsHelpers.register();
  registerSocketHandlers();
}
