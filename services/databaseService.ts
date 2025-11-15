import { database } from "./appwrite";

const databaseService = {
  //List Documents
  async listDocuments(dbId: string, colId: string, queries: string[] = []) {
    try {
      const response = await database.listDocuments(dbId, colId, queries);
      return response.documents || [];
    } catch (error: any) {
      console.error("List documents failed:", error.message);
      return { error: error.message };
    }
  },
  //Create Documents
  async createDocument(dbId: string, colId: string, data: any, id = null) {
    try {
      return await database.createDocument(dbId,colId, id, data);
    } catch (error) {}
  },
};

export default databaseService;
