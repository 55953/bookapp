import { Client, Account, Avatars, Databases } from 'react-native-appwrite'

export const client  = new Client()
  .setEndpoint('https://fra.cloud.appwrite.io/v1') // Your Appwrite endpoint
  .setProject('688e628f003d8f66884d'); // Your Appwrite project ID
  //.setPlatform('dev.ren.frontend'); // Your Appwrite platform ID

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);