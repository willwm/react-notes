import { useEffect, useState } from 'react';
import { Plus, StickyNote } from 'lucide-react';
import { supabase, Note } from './lib/supabase';
import { NoteCard } from './components/NoteCard';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNotes();
  }, []);

  async function loadNotes() {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (error) {
      console.error('Error loading notes:', error);
    } finally {
      setLoading(false);
    }
  }

  async function createNote() {
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([{ content: '' }])
        .select()
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setNotes([data, ...notes]);
      }
    } catch (error) {
      console.error('Error creating note:', error);
    }
  }

  async function updateNote(id: string, content: string) {
    try {
      const { error } = await supabase
        .from('notes')
        .update({ content, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) throw error;
      setNotes(notes.map(note =>
        note.id === id ? { ...note, content, updated_at: new Date().toISOString() } : note
      ));
    } catch (error) {
      console.error('Error updating note:', error);
    }
  }

  async function deleteNote(id: string) {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setNotes(notes.filter(note => note.id !== id));
    } catch (error) {
      console.error('Error deleting note:', error);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <StickyNote size={40} className="text-blue-500" />
            <h1 className="text-5xl font-bold text-gray-800">Notes</h1>
          </div>
          <p className="text-gray-600 text-lg">Capture your thoughts, one card at a time</p>
        </div>

        <div className="mb-8 flex justify-center">
          <button
            onClick={createNote}
            className="group px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-3 text-lg font-medium"
          >
            <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
            New Note
          </button>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
            <p className="mt-4 text-gray-600">Loading your notes...</p>
          </div>
        ) : notes.length === 0 ? (
          <div className="text-center py-20">
            <StickyNote size={64} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 text-xl">No notes yet. Create your first one!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onUpdate={updateNote}
                onDelete={deleteNote}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
