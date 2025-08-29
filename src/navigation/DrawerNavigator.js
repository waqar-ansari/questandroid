import React, {useEffect, useState} from 'react';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {Image, StyleSheet, TouchableOpacity} from 'react-native';
import SalesDashboard from '../screens/user/sales/SalesDashboard';
import SalesPersonContacts from '../screens/user/sales/SalesPersonContacts';
import SalesPersonCalendar from '../screens/user/sales/SalesPersonCalendar';
import CustomDrawerContent from '../components/CustomDrawerContent';
import Icons from '../constants/Icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AddEditContact from '../screens/user/sales/EditContact';
import Ionicons from 'react-native-vector-icons/Ionicons';
import EditContact from '../screens/user/sales/EditContact';
import AddContact from '../screens/user/sales/AddContact';
import Scan from '../screens/user/sales/Scan';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

// Stack Navigator for Contacts
const ContactsStackNavigator = () => {
  return (
    <Stack.Navigator>
      {/* Main Contacts Screen */}
      <Stack.Screen
        name="SalesPersonContacts"
        component={SalesPersonContacts}
        options={({navigation}) => ({
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.toggleDrawer()}
              style={styles.headerButton}>
              <Image source={Icons.hamburgerIcon} style={styles.headerIcon} />
            </TouchableOpacity>
          ),
          title: 'Contacts',
        })}
      />
      {/* Edit Contact Screen */}
      <Stack.Screen
        name="EditContact"
        component={EditContact}
        options={({navigation}) => ({
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.headerButton}>
              <Ionicons
                name="arrow-back"
                size={24}
                color="black"
                style={{marginRight: 20}}
              />
            </TouchableOpacity>
          ),
          title: 'Edit Contact',
        })}
      />
      <Stack.Screen
        name="AddContact"
        component={AddContact}
        options={({navigation}) => ({
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.headerButton}>
              <Ionicons
                name="arrow-back"
                size={24}
                color="black"
                style={{marginRight: 20}}
              />
            </TouchableOpacity>
          ),
          title: 'Add Contact',
        })}
      />
      <Stack.Screen
        name="Scan"
        component={Scan}
        options={({navigation}) => ({
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={styles.headerButton}>
              <Ionicons
                name="arrow-back"
                size={24}
                color="black"
                style={{marginRight: 20}}
              />
            </TouchableOpacity>
          ),
          title: 'Scanned Data',
        })}
      />
    </Stack.Navigator>
  );
};

// Drawer Navigator
const DrawerNavigator = ({setIsLoggedIn}) => {
  const [userInfo, setUserInfo] = useState('');

  useEffect(() => {
    const getLocalData = async () => {
      try {
        const userInfo = await AsyncStorage.getItem('userInfo');
        if (userInfo) {
          const parsedUserInfo = JSON.parse(userInfo);
          setUserInfo(parsedUserInfo);
        } else {
          console.log('No user info found.');
        }
      } catch (error) {
        console.error('Error retrieving userInfo:', error);
      }
    };

    getLocalData();
  }, []);

  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={props => (
        <CustomDrawerContent setIsLoggedIn={setIsLoggedIn} {...props} />
      )}
      screenOptions={{
        drawerStyle: {
          backgroundColor: '#fff',
          width: 300,
        },
        drawerActiveTintColor: '#7a7631',
      }}>
      {/* Home - SalesDashboard */}
      <Drawer.Screen
        name="Home"
        component={SalesDashboard}
        options={({navigation}) => ({
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.toggleDrawer()}
              style={{marginLeft: 20}}>
              <Image source={Icons.hamburgerIcon} style={styles.headerIcon} />
            </TouchableOpacity>
          ),
          title: 'Dashboard',
        })}
      />
      {/* Contacts - Stack Navigator */}
      <Drawer.Screen
        name="Contacts"
        component={ContactsStackNavigator}
        options={{
          headerShown: false, // Contacts managed by its own stack
        }}
      />
      {/* Calendar */}
      <Drawer.Screen
        name="Calendar"
        component={SalesPersonCalendar}
        options={({navigation}) => ({
          headerShown: true,
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.toggleDrawer()}
              style={{marginLeft: 20}}>
              <Image source={Icons.hamburgerIcon} style={styles.headerIcon} />
            </TouchableOpacity>
          ),
          title: 'Calendar',
        })}
      />
    </Drawer.Navigator>
  );
};

export default DrawerNavigator;

const styles = StyleSheet.create({
  drawerIcon: {
    width: 24,
    height: 24,
  },
  headerButton: {},
  headerIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 20,
  },
});
