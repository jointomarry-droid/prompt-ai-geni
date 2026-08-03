"use client";

import { useSyncExternalStore } from "react";
import { currentUser, getSession, type AuthUser } from "./auth";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("apg:auth", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("apg:auth", callback);
  };
}

function getSnapshot(): AuthUser | null {
  return currentUser();
}

function getServerSnapshot(): null {
  return null;
}

export function useAuthedUser(): AuthUser | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useIsAuthed(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => getSession() !== null,
    () => false
  );
}
