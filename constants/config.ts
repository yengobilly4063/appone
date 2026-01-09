export const appConfig = {
    appwrite: {
        projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? "",
        projectName: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_NAME ?? "",
        projectUrl: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT ?? "",
    },
};
