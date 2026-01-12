import { Client, Account, Avatars, ID, Databases, TablesDB } from "react-native-appwrite";
import { appConfig } from "../constants/config";

export const appwriteClient = new Client()
    .setProject(appConfig.appwrite.projectId)
    .setEndpoint(appConfig.appwrite.projectUrl);

export const appwriteAccount = new Account(appwriteClient);

export const appwriteAvatars = new Avatars(appwriteClient);

export const appwriteDatabases = new Databases(appwriteClient);

export const appwriteTablesDb = new TablesDB(appwriteClient);

export const AppWriteID = ID;
