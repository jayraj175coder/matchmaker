"use client";

import { Edit, Plus, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCrmStore } from "@/features/crm/crm-store";

export function NotesPanel({ profileId }: { profileId: string }) {
  const [body, setBody] = useState("");
  const [editing, setEditing] = useState<string | null>(null);
  const allNotes = useCrmStore((state) => state.notes);
  const notes = useMemo(() => allNotes.filter((note) => note.profileId === profileId), [allNotes, profileId]);
  const addNote = useCrmStore((state) => state.addNote);
  const editNote = useCrmStore((state) => state.editNote);
  const deleteNote = useCrmStore((state) => state.deleteNote);

  function submit() {
    if (!body.trim()) return;
    if (editing) {
      editNote(editing, body.trim());
      setEditing(null);
    } else {
      addNote(profileId, body.trim());
    }
    setBody("");
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Matchmaker Notes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input placeholder="Client requested NRI matches" value={body} onChange={(event) => setBody(event.target.value)} />
          <Button onClick={submit} size="icon" aria-label="Save note">
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {notes.length === 0 ? <p className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">No notes yet.</p> : null}
          {notes.map((note) => (
            <div key={note.id} className="rounded-md border bg-background p-3">
              <p className="text-sm">{note.body}</p>
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{new Date(note.updatedAt).toLocaleString()}</span>
                <span className="flex gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => {
                      setEditing(note.id);
                      setBody(note.body);
                    }}
                    aria-label="Edit note"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => deleteNote(note.id)} aria-label="Delete note">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
