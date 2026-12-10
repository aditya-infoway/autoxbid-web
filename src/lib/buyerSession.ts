import { useSyncExternalStore } from "react";

const tokenKey = "buyerAuthToken";
const changeEvent = "buyer-session-change";

function subscribe(listener: () => void) {
  window.addEventListener(changeEvent, listener);
  window.addEventListener("force-logout", listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(changeEvent, listener);
    window.removeEventListener("force-logout", listener);
    window.removeEventListener("storage", listener);
  };
}

export function getBuyerToken() {
  return localStorage.getItem(tokenKey);
}

export function setBuyerToken(token: string | null) {
  if (token) localStorage.setItem(tokenKey, token);
  else localStorage.removeItem(tokenKey);
  window.dispatchEvent(new Event(changeEvent));
}

export function useBuyerToken() {
  return useSyncExternalStore(subscribe, getBuyerToken);
}
