import { create } from "zustand";
import type { FloatingReaction } from "@/features/room/types";

const REACTION_LIFETIME_MS = 2500;
const APPLAUSE_DURATION_MS = 2000;

/** Ephemeral UI state: reactions, applause, voice chat toggle. */
interface UiState {
  reactions: FloatingReaction[];
  applauseActive: boolean;
  voiceChatEnabled: boolean;
  addReaction: (emoji: string, sender: string) => void;
  removeReaction: (id: string) => void;
  triggerApplause: () => void;
  setVoiceChatEnabled: (enabled: boolean) => void;
}

export const useUiStore = create<UiState>((set) => ({
  reactions: [],
  applauseActive: false,
  voiceChatEnabled: false,

  addReaction: (emoji, sender) => {
    const id = crypto.randomUUID();
    const x = 10 + Math.random() * 80;
    set((state) => ({
      reactions: [...state.reactions, { id, emoji, sender, x }],
    }));
    setTimeout(() => {
      useUiStore.getState().removeReaction(id);
    }, REACTION_LIFETIME_MS);
  },

  removeReaction: (id) =>
    set((state) => ({
      reactions: state.reactions.filter((r) => r.id !== id),
    })),

  triggerApplause: () => {
    set({ applauseActive: true });
    setTimeout(() => set({ applauseActive: false }), APPLAUSE_DURATION_MS);
  },

  setVoiceChatEnabled: (voiceChatEnabled) => set({ voiceChatEnabled }),
}));
