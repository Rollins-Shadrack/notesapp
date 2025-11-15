import { ID } from "react-native-appwrite";
import databaseService from "./databaseService";

//Appwrite database and collection id
const dbId = process.env.EXPO_PUBLIC_APPWRITE_DB_ID;
const colId = process.env.EXPO_PUBLIC_APPWRITE_COL_NOTES_ID;

const noteService = {
    //GetNotes
    async getNotes(){
        const response = await databaseService.listDocuments(dbId!,colId!);
        if("error" in response){
            return {error:response.error}
        }
        
        return {data:response}
    },
    //create notes
    
}

export default noteService