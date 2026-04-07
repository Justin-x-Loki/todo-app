const appConfig = require('./app.json');
require('dotenv').config();

module.exports = () => ({
  ...appConfig,
  expo: {
    ...appConfig.expo,
    extra: {
      ...appConfig.expo.extra,
      supabaseUrl: process.env.SUPABASE_URL || appConfig.expo.extra.supabaseUrl,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY || appConfig.expo.extra.supabaseAnonKey,
    },
  },
});
