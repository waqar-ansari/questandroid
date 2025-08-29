import React, {useEffect, useState} from 'react';
import {
  Image,
  StyleSheet,
  Text,
  Animated,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch} from 'react-redux';
import {Formik} from 'formik';
import * as yup from 'yup';
import {setLoginDetails} from '../../redux/slice/authSlice';
import Icons from '../../constants/Icons';
import Images from '../../constants/Images';
import {COLORS, FONTS} from '../../assets/theme/Theme';
import {Responsive} from '../../assets/theme/Layout';
import {Button40W} from '../../components/buttons/ApplicationButton';
import ApplicationPasswordInput from '../../components/inputs/ApplicationPasswordInput';
import CommonInput from '../../components/inputs/ApplicationInput';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ({setIsLoggedIn, setUserInfo}) => {
  const [rememberMe, setRememberMe] = useState(false);
  const [loginError, setLoginError] = useState(''); // State to store error messages
  const dispatch = useDispatch();

  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;

  const LoginValidationSchema = yup.object().shape({
    email: yup
      .string()
      .required('Email is required')
      .matches(emailRegex, 'Enter a valid Email Address'),
    password: yup.string().required('Password is required'),
  });

  const startLogin = async (values, {resetForm}) => {
    try {
      setLoginError(''); // Clear any existing error messages
      const loginFormData = new FormData();
      loginFormData.append('email', values.email);
      loginFormData.append('password', values.password);
console.log(loginFormData,"loginFormData");

      const authToken =
        'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiYXBwX2FwaV9rZXkiLCJuYW1lIjoiYXBwX2FwaV9rZXkiLCJBUElfVElNRSI6MTc1NTU5NTA2M30.9wFC0KpEwtTWwIFplcuK-77ITitgMWpcA9X6KzAimaw';

      const response = await fetch(
        'https://questrealestatecrm.com/admin/api_controller/login',
        // 'https://crm.questrealestate.ae/admin/api_controller/login',
        {
          method: 'POST',
          headers: {
            Authorization: authToken,
          },
          body: loginFormData,
        },
      );

      const result = await response.json();
console.log(result,"result from login");

      if (response.ok && result.code === 200) {
        setUserInfo(result); // Set userInfo state with the login result

        // Dispatch action to store user info in Redux
        dispatch(setLoginDetails(result));

        // Save authToken and userInfo in AsyncStorage
        await AsyncStorage.setItem('authToken', authToken);
        await AsyncStorage.setItem('userInfo', JSON.stringify(result)); // Store result instead of userInfo

        setIsLoggedIn(true);
        resetForm(); // Clear the form fields on successful login
      } else {
        setLoginError('Invalid email or password. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      setLoginError('An error occurred. Please try again later.');
    }
  };
 
  return (
    <Animated.ScrollView
      keyboardShouldPersistTaps="handled"
      automaticallyAdjustKeyboardInsets={true}an
      showsVerticalScrollIndicator={false}
      style={styles.container}>
      <View style={styles.questBloomLogoBox}>
        <Image source={Images.questBloomFullLogo} style={styles.questBloomLogo} />
      </View>

      <Text style={styles.heading}>Log in to your account</Text>
      <Text style={styles.subHeading}>
        Welcome back! Please enter your details.
      </Text>

      <Formik
        validationSchema={LoginValidationSchema}
        initialValues={{
          email: '',
          password: '',
        }}
        onSubmit={(values, actions) => startLogin(values, actions)}>
        {({
          handleBlur,
          handleChange,
          handleSubmit,
          errors,
          touched,
          values,
        }) => (
          <>
            <View style={{marginBottom: Responsive.height(20)}}>
              <CommonInput
                placeholderText={'Enter your email'}
                icon={Icons.lock}
                onchange={handleChange('email')}
                onBlur={handleBlur('email')}
                keyboardType={'email-address'}
                label={'Email'}
                val={values.email}
                flexViewStyle={{marginBottom: 0}}
                onError={errors.email && touched.email ? errors.email : null}
                errors={errors.email && touched.email}
              />
            </View>
            <View style={{marginBottom: Responsive.height(20)}}>
              <ApplicationPasswordInput
                placeholderText={'Enter your password'}
                label={'Password'}
                onchange={handleChange('password')}
                val={values.password}
                onBlur={handleBlur('password')}
                flexViewStyle={{marginBottom: 0}}
                onError={
                  errors.password && touched.password ? errors.password : null
                }
                errors={errors.password && touched.password}
              />
            </View>
            
            {loginError ? ( // Display error message if present
              <Text style={styles.errorText}>{loginError}</Text>
            ) : null}
            <Button40W content={'Sign in'} ButtonStyle={styles.loginBtn} onPress={handleSubmit} />
          </>
        )}
      </Formik>
    </Animated.ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Responsive.width(16),
    backgroundColor: COLORS.white,
  },
  checkboxContainer: {
    marginTop: Responsive.height(4),
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 17,
    height: 17,
    marginRight: Responsive.width(8),
  },
  forgotPassword: {
    color: '#023465',
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    fontSize: Responsive.width(12),
  },
  flexContainer: {
    flexDirection: 'row',
    justifyContent:'flex-end',
    alignItems: 'center',
    marginBottom: Responsive.height(24),
  },
  questBloomLogo: {
    width: Responsive.width(250),
    height: Responsive.height(60),
  },
  heading: {
    color: '#1F1F1F',
    alignSelf: 'center',
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    fontSize: Responsive.width(24),
    marginBottom: Responsive.height(8),
  },
  subHeading: {
    color: '#475467',
    fontSize: Responsive.width(16),
    fontFamily: FONTS.PlusJakartaSansRegular400,
    alignSelf: 'center',
    marginBottom: Responsive.height(71),
  },
  questBloomLogoBox: {
    alignItems: 'center',
    marginTop: Responsive.height(63),
    marginBottom: Responsive.height(59),
  },
  rememberMe: {
    fontFamily: FONTS.PlusJakartaSansMedium500,
    fontSize: 14,
    color: '#475467',
  },
  errorText: {
    color: 'red',
    fontSize: Responsive.width(14),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    textAlign: 'center',
    marginBottom: Responsive.height(12),
  },
  loginBtn:{
    backgroundColor:'#000'
  }
});

export default Login;
