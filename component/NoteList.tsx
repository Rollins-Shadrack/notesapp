import React from "react";
import { FlatList, View } from "react-native";
import Noteitem from "./Noteitem";
import { TNote } from "@/types/notes.types";

const NoteList = ({ notes }: { notes: TNote[] }) => {
  return (
    <View>
      <FlatList data={notes} keyExtractor={(item) => item.$id} renderItem={({ item }) => <Noteitem note={item} />} />
    </View>
  );
};

export default NoteList;
