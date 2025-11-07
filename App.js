import React from 'react';
import { UserProvider } from "./frontend/src/context/UserContext";
import { NavigationContainer } from "@react-navigation/native";
import AppNavigation from './AppNavigation';
import { StatusBar } from 'react-native';
import { colors } from './frontend/src/styles/theme';
import { SQLiteProvider } from 'expo-sqlite';
import { initializeDatabase } from './frontend/src/db/database';

const App = () => {
  return (
    <UserProvider>
      <SQLiteProvider 
        databaseName='pinkidays.db' 
        onInit={initializeDatabase}
      >
        <NavigationContainer>
          <StatusBar
            backgroundColor={colors.primary}
            barStyle="light-content"
          />
          <AppNavigation />
        </NavigationContainer>
      </SQLiteProvider>
    </UserProvider>
  );
};

export default App;