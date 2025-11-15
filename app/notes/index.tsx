import AddNoteModel from "@/component/AddNoteModel";
import NoteList from "@/component/NoteList";
import noteService from "@/services/noteService";
import { TNote } from "@/types/notes.types";
import { useEffect, useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity, Alert } from "react-native";

const NoteScreen = () => {
  const [notes, setNotes] = useState<TNote[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [newNote, setNewNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    setLoading(true);
    const response = await noteService.getNotes();

    if ("error" in response) {
      setError(response.error);
      Alert.alert("Error", response.error);
    } else {
      const notes: TNote[] = response.data.map((doc) => ({
    $id: doc.$id,
    text: doc.text,
  }));

  setNotes(notes);
      setError(null);
    }
    setLoading(false);
  };
  //add new note
  const addNote = () => {
    if (newNote.trim() === "") return;
    setNotes((prevNotes) => [...prevNotes, { id: Date.now.toString(), text: newNote }]);
    setNewNote("");
    setModalVisible(false);
  };
  return (
    <View style={styles.container}>
      <NoteList notes={notes} />
      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Add Note</Text>
      </TouchableOpacity>
      <AddNoteModel modalVisible={modalVisible} setModalVisible={setModalVisible} newNote={newNote} setNewNote={setNewNote} addNote={addNote} />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  addButton: {
    position: "absolute",
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
export default NoteScreen;
