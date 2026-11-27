import { create } from 'zustand';

/** App-wide UI state: a pretend sign-in and a display setting. */
type Session = {
  signedIn: boolean;
  compact: boolean;
  toggleSignIn: () => void;
  setCompact: (compact: boolean) => void;
};

export const useSession = create<Session>()((set) => ({
  signedIn: false,
  compact: false,
  toggleSignIn: () => set((s) => ({ signedIn: !s.signedIn })),
  setCompact: (compact) => set({ compact }),
}));
