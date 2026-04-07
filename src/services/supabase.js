import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

// Replace these with YOUR Supabase credentials from Step 2
const supabaseUrl = Constants.expoConfig.extra.supabaseUrl;  // e.g., https://xxxxx.supabase.co
const supabaseAnonKey = Constants.expoConfig.extra.supabaseAnonKey; // The long eyJ... key

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
