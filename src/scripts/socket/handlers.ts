import { moduleApi } from "../api.ts";
import { moduleSocket } from "./module-socket.ts";

function getStatus() {
  return moduleApi.getStatus();
}

function allowActiveUser(user: User) {
  return user.active;
}

/** Register each named operation on every client during init. */
export function registerSocketHandlers() {
  moduleSocket.register("getStatus", getStatus, { authorize: allowActiveUser });
  moduleSocket.compat.register("getStatus", getStatus, { authorize: allowActiveUser });
}
