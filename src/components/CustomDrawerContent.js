import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import Icons from '../constants/Icons';
import Images from '../constants/Images';
import {Responsive} from '../assets/theme/Layout';
import {StackActions, useNavigation} from '@react-navigation/native';
import {FONTS} from '../assets/theme/Theme';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CustomDrawerContent = ({setIsLoggedIn, ...props}) => {
  const [userInfo, setUserInfo] = useState(null);
  const navigation = useNavigation();
  const handleLogout = async () => {
    try {
      // Remove authToken from AsyncStorage
      await AsyncStorage.removeItem('authToken');
      setIsLoggedIn(false);
      navigation.reset({
        index: 0,
        routes: [{name: 'Login'}],
      });
      // Optionally, clear user data from Redux state

      // For example, using navigation.reset() if you're using React Navigation
    } catch (error) {
      console.error('Error removing auth token:', error);
    }
  };

  const fetchUserInfo = async () => {
    try {
      const userData = await AsyncStorage.getItem('userInfo');
      if (userData) {
        const parsedData = JSON.parse(userData);
        setUserInfo(parsedData); // Set userInfo to state
      } else {
        console.log('No user info found in local storage.');
      }
    } catch (error) {
      console.error('Error retrieving user info:', error);
    }
  };

  useEffect(() => {
    fetchUserInfo(); // Fetch userInfo on component mount
  }, []);

  const getInitials = () => {
    if (userInfo && userInfo.data) {
      const firstName = userInfo.data.firstname || '';
      const lastName = userInfo.data.lastname || '';
  
      // If last name is available, return first letter of both names
      if (lastName) {
        return `${firstName.charAt(0).toUpperCase()}${lastName.charAt(0).toUpperCase()}`;
      }
      // If only first name is available, return the first letter of the first name
      return firstName.charAt(0).toUpperCase();
    }
  
    // Return 'G' for Guest User when no user info is available
    return 'G';
  };
  return (
    <View style={styles.container}>
      <DrawerContentScrollView
        {...props}
        contentContainerStyle={styles.drawerContent}>
        <View style={styles.logoContainer}>
          <Image source={Images.questBloomFullLogo} style={styles.logo} />
        </View>
        <DrawerItemList {...props} />
      </DrawerContentScrollView>
      <TouchableOpacity
        activeOpacity={0.6}
        style={styles.logoutButton}
        onPress={handleLogout}>
        <View style={styles.flexContainer}>
          <View style={styles.innerFlex}>
            {/* <Image source={Icons.userIcon} style={styles.userIcon} /> */}

            <View style={styles.userIcon}>
              <Text style={{color:'#fff'}}>{getInitials()}</Text>
            </View>
            <View>
              <Text style={styles.userName}>
                {userInfo
                  ? `${userInfo.data.firstname} ${userInfo.data.lastname}`
                  : 'Guest User'}
              </Text>
              <Text style={styles.userEmail}>Logout</Text>
            </View>
          </View>
          <Image source={Icons.logoutIcon} style={styles.logoutIcon} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },

  logoContainer: {
    marginLeft: Responsive.width(16),
    marginTop: Responsive.height(24),
    marginBottom: Responsive.height(32),
  },
  logo: {
    width: 200,
    height: 50,
    resizeMode: 'contain',
  },
  logoutButton: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#ddd',
  },
  logoutText: {
    fontSize: 16,
    color: '#f00',
    textAlign: 'center',
  },
  userIcon: {
    width: 40,
    height: 40,
    borderRadius: 50,
    backgroundColor:'#000',
    justifyContent:'center',
    alignItems:'center',
    marginRight: Responsive.width(10),
  },
  userName: {
    color: '#1F1F1F',
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
  },
  userEmail: {
    color: '#475467',
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansRegular400,
  },
  logoutIcon: {
    width: 20,
    height: 20,
    marginLeft: Responsive.width(10),
  },
  flexContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  innerFlex: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default CustomDrawerContent;
