import TextRecognition from '@react-native-ml-kit/text-recognition';
import { useNavigation, useRoute } from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  Alert,
  Platform,
  TouchableOpacity,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';


const Scan = () => {

  const [textChunks, setTextChunks] = useState([]);
  const [secondaryNumber, setSecondaryNumber] = useState(false);
  const [parsedContact, setParsedContact] = useState({
    name: '',
    phone: '',
    email: '',
    website: '',
    secondaryPhone: '',
  });

  const [phoneOpen, setPhoneOpen] = useState(false);
  const [phoneValue, setPhoneValue] = useState(null);
  const [secondaryPhoneValue, setSecondaryPhoneValue] = useState(null);
  const [nameOpen, setNameOpen] = useState(false);
  const [nameValue, setNameValue] = useState(null);
  const [emailOpen, setEmailOpen] = useState(false);
  const [emailValue, setEmailValue] = useState(null);
  const [websiteOpen, setWebsiteOpen] = useState(false);
  const [websiteValue, setWebsiteValue] = useState(null);

const navigation = useNavigation()
  const route = useRoute();
  const { image } = route.params || {}; // Destructure the image URI

  const recognizeText = async () => {
    if (image) {
      const result = await TextRecognition.recognize(image);
      if (result) {
        const chunks = result.text.split('\n');

        let firstName = '';
        let lastName = '';
        let phone = '';
        let email = '';
        let website = '';
        let secondaryPhone = '';
        const phoneRegex =
          /^[\+]?(\d{1,3})?([\s\W]?(\(?\d+\)?))*[-\s\.]?(\d+[-\s\.]?)*\d+$/im;
        const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
        const websiteRegex =
          /(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})([\/\S]*)?/g;
        chunks.forEach(chunk => {
          if (emailRegex.test(chunk)) {
            email = chunk.match(emailRegex)[0];
          } else if (websiteRegex.test(chunk)) {
            website = chunk.match(websiteRegex)[0]; // Extract first match from the array
          } else if (phoneRegex.test(chunk)) {
            phone = chunk.match(phoneRegex)[0]; // Extract first match from the array
            secondaryPhone = phone;
          } else if (!firstName) {
            const nameParts = chunk.split(' ');
            if (nameParts.length > 1) {
              firstName = nameParts[0];
              lastName = nameParts.slice(1).join(' ');
            } else {
              firstName = chunk;
            }
          }
        });
        setParsedContact({
          name: firstName + ' ' + lastName,
          phone,
          secondaryPhone: '',
          email,
          website,
        });
        setPhoneValue(phone);
        setSecondaryPhoneValue(phone);
        setNameValue(firstName + ' ' + lastName); // Store full name
        setEmailValue(email);
        setWebsiteValue(website);

        const formattedChunks = chunks.map(chunk => ({
          label: chunk,
          value: chunk,
        }));
        setTextChunks(formattedChunks);
      }
    }
  };

  const handleNextStep = () => {
    navigation.navigate('AddContact', {
      contactToBeSaved: {
        name: nameValue,
        phone: phoneValue,
        email: emailValue,
        website: websiteValue,
      },
    });

  };
  useEffect(() => {
    if (image) recognizeText();
  }, [image]);

  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      <ScrollView
        contentContainerStyle={{backgroundColor: '#fff', padding: 20}}
        nestedScrollEnabled={true}>
        {textChunks.length > 0 && (
          <View>
            <Text style={{marginTop: 10, color: '#000'}}> Name :</Text>
            <DropDownPicker
              open={nameOpen}
              value={nameValue}
              items={textChunks}
              listMode="SCROLLVIEW"
              scrollViewProps={{
                nestedScrollEnabled: true,
              }}
              searchable
              setOpen={setNameOpen}
              onChangeValue={val => {
                setNameValue(val);
                setParsedContact(prev => ({...prev, name: val}));
              }}
              setValue={val => {
                setNameValue(val);
              }}
              setItems={setTextChunks}
              zIndex={6}
              placeholder="Select Name"
              style={styles.dropdown}
              dropDownContainerStyle={{
                borderColor: '#ababab',
              }}
              searchTextInputStyle={{borderColor: '#ababab'}}
              searchContainerStyle={{borderBottomColor: '#ababab'}}
            />

            <Text style={{marginTop: 20, color: '#000'}}> Phone Number :</Text>
            <DropDownPicker
              open={phoneOpen}
              value={phoneValue}
              items={textChunks}
              searchable
              setOpen={setPhoneOpen}
              listMode="SCROLLVIEW"
              scrollViewProps={{
                nestedScrollEnabled: true,
              }}
              setValue={val => {
                setPhoneValue(val);
              }}
              onChangeValue={val => {
                setPhoneValue(val);
                setParsedContact(prev => ({...prev, phone: val}));
              }}
              setItems={setTextChunks}
              zIndex={5}
              placeholder="Select Phone"
              style={styles.dropdown}
              dropDownContainerStyle={{
                borderColor: '#ababab',
              }}
              searchTextInputStyle={{borderColor: '#ababab'}}
              searchContainerStyle={{borderBottomColor: '#ababab'}}
            />

            <Text style={{marginTop: 20, color: '#000'}}> Email :</Text>
            <DropDownPicker
              open={emailOpen}
              value={emailValue}
              items={textChunks}
              listMode="SCROLLVIEW"
              scrollViewProps={{
                nestedScrollEnabled: true,
              }}
              searchable
              setOpen={setEmailOpen}
              setValue={val => {
                setEmailValue(val);
              }}
              onChangeValue={val => {
                setEmailValue(val);
                setParsedContact(prev => ({...prev, email: val}));
              }}
              setItems={setTextChunks}
              zIndex={3}
              placeholder="Select Email"
              style={styles.dropdown}
              dropDownContainerStyle={{
                borderColor: '#ababab',
              }}
              searchTextInputStyle={{borderColor: '#ababab'}}
              searchContainerStyle={{borderBottomColor: '#ababab'}}
            />
            <Text style={{marginTop: 20, color: '#000'}}> Website :</Text>
            <DropDownPicker
              open={websiteOpen}
              value={websiteValue}
              items={textChunks}
              listMode="SCROLLVIEW"
              scrollViewProps={{
                nestedScrollEnabled: true,
              }}
              searchable
              setOpen={setWebsiteOpen}
              setValue={val => {
                setWebsiteValue(val);
              }}
              onChangeValue={val => {
                setWebsiteValue(val);
                setParsedContact(prev => ({...prev, website: val}));
              }}
              setItems={setTextChunks}
              zIndex={2}
              placeholder="Select Website"
              style={styles.dropdown}
              dropDownContainerStyle={{
                borderColor: '#ababab',
              }}
              searchTextInputStyle={{borderColor: '#ababab'}}
              searchContainerStyle={{borderBottomColor: '#ababab'}}
            />
            <View style={{zIndex: 1}}>
              <View style={{marginTop: 20}}></View>
              <View style={{marginTop: 20}}>
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleNextStep}>
                  <Text style={styles.buttonText}>
                   Next
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
};
export default Scan;
const styles = StyleSheet.create({
  button: {
    backgroundColor: '#023465',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  dropdown: {
    // borderColor: '#ababab',
    maxHeight: 180,
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#ababab',
    backgroundColor: 'white',
  },
});
