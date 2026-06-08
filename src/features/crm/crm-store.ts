"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nowIso } from "@/lib/utils";
import type { Activity, JourneyStatus, Note } from "@/types/profile";

interface CrmState {
  notes: Note[];
  activities: Activity[];
  sentMatches: { clientId: string; matchId: string; intro: string; createdAt: string }[];
  statuses: Record<string, JourneyStatus>;
  addActivity: (profileId: string, type: Activity["type"], message: string) => void;
  addNote: (profileId: string, body: string) => void;
  editNote: (noteId: string, body: string) => void;
  deleteNote: (noteId: string) => void;
  sendMatch: (clientId: string, matchId: string, intro: string) => void;
  setStatus: (profileId: string, status: JourneyStatus) => void;
}

const id = () => Math.random().toString(36).slice(2, 10);

export const useCrmStore = create<CrmState>()(
  persist(
    (set) => ({
      notes: [],
      activities: [],
      sentMatches: [],
      statuses: {},
      addActivity: (profileId, type, message) =>
        set((state) => ({
          activities: [{ id: id(), profileId, type, message, createdAt: nowIso() }, ...state.activities].slice(0, 120)
        })),
      addNote: (profileId, body) =>
        set((state) => ({
          notes: [{ id: id(), profileId, body, createdAt: nowIso(), updatedAt: nowIso() }, ...state.notes],
          activities: [{ id: id(), profileId, type: "Notes Added", message: "Note added", createdAt: nowIso() }, ...state.activities]
        })),
      editNote: (noteId, body) =>
        set((state) => {
          const note = state.notes.find((item) => item.id === noteId);
          return {
            notes: state.notes.map((item) => (item.id === noteId ? { ...item, body, updatedAt: nowIso() } : item)),
            activities: note ? [{ id: id(), profileId: note.profileId, type: "Notes Edited", message: "Note updated", createdAt: nowIso() }, ...state.activities] : state.activities
          };
        }),
      deleteNote: (noteId) =>
        set((state) => {
          const note = state.notes.find((item) => item.id === noteId);
          return {
            notes: state.notes.filter((item) => item.id !== noteId),
            activities: note ? [{ id: id(), profileId: note.profileId, type: "Notes Deleted", message: "Note removed", createdAt: nowIso() }, ...state.activities] : state.activities
          };
        }),
      sendMatch: (clientId, matchId, intro) =>
        set((state) => ({
          sentMatches: [{ clientId, matchId, intro, createdAt: nowIso() }, ...state.sentMatches],
          activities: [{ id: id(), profileId: clientId, type: "Match Sent", message: `Match shared with ${matchId}`, createdAt: nowIso() }, ...state.activities],
          statuses: { ...state.statuses, [clientId]: "Match Sent" }
        })),
      setStatus: (profileId, status) =>
        set((state) => ({
          statuses: { ...state.statuses, [profileId]: status },
          activities: [{ id: id(), profileId, type: "Status Changed", message: `Status changed to ${status}`, createdAt: nowIso() }, ...state.activities]
        }))
    }),
    { name: "tdc-crm" }
  )
);
