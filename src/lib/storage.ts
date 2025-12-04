export interface Note {
  id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

const STORAGE_KEY = 'notes-app-data';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export const storage = {
  async getAllNotes(): Promise<Note[]> {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const notes = JSON.parse(data) as Note[];
    return notes.sort((a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  },

  async createNote(): Promise<Note> {
    const notes = await this.getAllNotes();
    const newNote: Note = {
      id: generateId(),
      content: '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    notes.unshift(newNote);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    return newNote;
  },

  async updateNote(id: string, content: string): Promise<void> {
    const notes = await this.getAllNotes();
    const index = notes.findIndex(note => note.id === id);
    if (index !== -1) {
      notes[index].content = content;
      notes[index].updated_at = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    }
  },

  async deleteNote(id: string): Promise<void> {
    const notes = await this.getAllNotes();
    const filtered = notes.filter(note => note.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  }
};
