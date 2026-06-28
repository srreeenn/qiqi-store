"use client";

import { useReducer, useEffect, useRef, Dispatch } from "react";

// Internal-only action — never exposed to consumers
type HydrateAction<S> = { type: "__HYDRATE__"; payload: S };

// Wraps any reducer to handle the hydration action before passing through
function wrapReducer<S, A>(reducer: (state: S, action: A) => S) {
  return (state: S, action: A | HydrateAction<S>): S => {
    if ((action as HydrateAction<S>).type === "__HYDRATE__") {
      return (action as HydrateAction<S>).payload;
    }
    return reducer(state, action as A);
  };
}

export function usePersistedReducer<S, A>(
  reducer: (state: S, action: A) => S,
  initialState: S,
  storageKey: string
): [S, Dispatch<A>] {
  // Stable ref so the wrapped reducer identity never changes between renders
  const wrappedReducer = useRef(wrapReducer(reducer));

  const [state, dispatch] = useReducer(wrappedReducer.current, initialState);

  // Tracks whether the initial mount render has passed
  // Prevents writing empty state to localStorage before hydration fires
  const isFirstRender = useRef(true);

  // Effect 1: Hydrate from localStorage on mount (client-only)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        dispatch({
          type: "__HYDRATE__",
          payload: JSON.parse(stored),
        } as unknown as A);
      }
    } catch {
      // Corrupted JSON — clear it and start fresh
      localStorage.removeItem(storageKey);
    }
  }, [storageKey]);

  // Effect 2: Persist on every state change — skip first render
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return; // Don't write { items: [] } over stored data on mount
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // localStorage unavailable: private mode, storage quota exceeded, etc.
    }
  }, [state, storageKey]);

  return [state, dispatch as Dispatch<A>];
}