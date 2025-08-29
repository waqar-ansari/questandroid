

import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Login from './src/screens/public/Login';
import DrawerNavigator from './src/navigation/DrawerNavigator';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSelector } from 'react-redux';

const Stack = createNativeStackNavigator();

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const userInfoFromRedux = useSelector(state => state.auth.user);

  const getAuthToken = async () => {
    try {
      const authToken = await AsyncStorage.getItem('authToken');
      if (authToken !== null) {
        setIsLoggedIn(true);  // Set user as logged in if token exists
      } else {
        console.log('No auth token found');
        setIsLoggedIn(false); // No token, set logged out state
      }
    } catch (error) {
      console.error('Error retrieving auth token', error);
      setIsLoggedIn(false); // In case of error, assume user is logged out
    }
  };
  useEffect(() => {
    getAuthToken();
  }, []);
  
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isLoggedIn ? (
          <Stack.Screen name="DrawerNavigator">
            {props => <DrawerNavigator {...props} setIsLoggedIn={setIsLoggedIn} />}
          </Stack.Screen>
        ) : (
          <Stack.Screen name="Login">
            {props => <Login {...props} setIsLoggedIn={setIsLoggedIn} setUserInfo={setUserInfo} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;