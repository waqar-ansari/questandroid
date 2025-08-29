import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import React, {useEffect, useState} from 'react';
import {
  View,
  TextInput,
  Button,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import DropDownPicker from 'react-native-dropdown-picker';
import {getAllData} from '../../../redux/slice/contactsTableSlice';
import {useDispatch} from 'react-redux';
import {launchCamera} from 'react-native-image-picker';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
const AddContact = ({route}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState(null);
  const [source, setSource] = useState(null);
  const [assigned, setAssigned] = useState(null);
  const [user, setUser] = useState(null);
  const [statusOpen, setStatusOpen] = useState(false);
  const [sourceOpen, setSourceOpen] = useState(false);
  const [assignedOpen, setAssignedOpen] = useState(false);
  const [sourceItems, setSourceItems] = useState([]);
  const [assignedItems, setAssignedItems] = useState([]);
  const [statusItems, setStatusItems] = useState([]);
  const [image, setImage] = useState(null);

  const navigation = useNavigation();
  const {contact} = route.params || {};
  const {contactToBeSaved} = route.params || {};
  const dispatch = useDispatch();

  const getLocalData = async () => {
    try {
      const localUserData = await AsyncStorage.getItem('userInfo');
      if (localUserData && localUserData.trim() !== '') {
        try {
          const parsedData = JSON.parse(localUserData);
          setUser(parsedData); // Set the parsed object in state
        } catch (parseError) {
          console.error('Error parsing JSON:', parseError);
        }
      } else {
        console.log('No user data found or invalid data');
      }
    } catch (error) {
      console.error('Error retrieving user data', error);
    }
  };

  useEffect(() => {
    if (contactToBeSaved) {
      setName(contactToBeSaved.name || '');
      setEmail(contactToBeSaved.email || '');
      setPhone(contactToBeSaved.phone || '');
    }
  }, [contactToBeSaved]);
  useEffect(() => {
    getLocalData();
  }, []);

  useEffect(() => {
    const fetchStatuses = async () => {
      try {
        // Prepare the FormData
        const formData = new FormData();
        formData.append('staffid', '1');

        // Prepare the request options
        const response = await fetch(
          'https://questrealestatecrm.com/admin/api_controller/get_statuses',
          // 'https://crm.questrealestate.ae/admin/api_controller/get_statuses',
          {
            method: 'POST',
            headers: {
              Authorization:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
            },
            body: formData,
          },
        );

        // Check if response is OK
        if (response.ok) {
          const statusResult = await response.json();
          const formattedStatus = statusResult.data.map(item => ({
            label: item.name,
            value: item.id,
          }));
          setStatusItems(formattedStatus);
        } else {
          console.error('Failed to fetch data', response.status);
        }
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchStatuses();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token =
          'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw';

        const [sourcesResponse, staffsResponse] = await Promise.all([
          fetch(
            'https://questrealestatecrm.com/admin/api_controller/get_sources',
            // 'https://crm.questrealestate.ae/admin/api_controller/get_sources',
            {
              headers: {
                Authorization: `${token}`,
              },
            },
          ),
          fetch(
            'https://questrealestatecrm.com/admin/api_controller/get_staffs',
            // 'https://crm.questrealestate.ae/admin/api_controller/get_staffs',
            {
              headers: {
                Authorization: `${token}`,
              },
            },
          ),
        ]);

        const sourcesResult = await sourcesResponse.json();
        const staffsResult = await staffsResponse.json();

        if (sourcesResponse.ok) {
          const formattedSources = sourcesResult.data.map(item => ({
            label: item.name,
            value: item.id,
          }));
          setSourceItems(formattedSources);
        } else {
          Alert.alert('Error', 'Failed to fetch sources');
        }

        if (staffsResponse.ok) {
          const formattedStaffs = staffsResult.data.map(item => ({
            label: item.name,
            value: item.id,
          }));
          setAssignedItems(formattedStaffs);
        } else {
          Alert.alert('Error', 'Failed to fetch staff data');
        }
      } catch (error) {
        console.error(error);
        Alert.alert('Error', 'Could not load data');
      }
    };

    fetchData();
  }, []);

  const handleSave = async () => {
    const formData = new FormData();
    formData.append('staffid', user.data.staffid);
    formData.append('name', name);
    formData.append('company', company);
    formData.append('email', email);
    formData.append('phone', phone);
    formData.append('status', status);
    formData.append('source', source);
    formData.append('assigned', assigned);

    try {
      const response = await fetch(
        'https://questrealestatecrm.com/admin/api_controller/manage_contact',
        // 'https://crm.questrealestate.ae/admin/api_controller/manage_contact',
        {
          method: 'POST',
          headers: {
            Authorization:
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
          },
          body: formData,
        },
      );

      const result = await response.json();

      if (response.ok) {
        Alert.alert('Success', 'Contact saved successfully');
        dispatch(
          getAllData({
            staffid: user.data.staffid,
            is_admin: user.data.admin,
          }),
        );

        navigation.goBack();
      } else {
        Alert.alert('Error', result.message || 'Something went wrong');
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'Failed to save contact');
    }
  };
  useEffect(() => {
    if (contact?.status) {
      setStatus(contact.status);
    }
  }, [contact]);

  useEffect(() => {
    if (contact) {
      setName(contact.name || '');
      setCompany(contact.company || '');
      setEmail(contact.email || '');
      setPhone(contact.phonenumber || '');
      setStatus(contact.status || null);
      setSource(contact.source || null);
      setAssigned(contact.assigned || null);
    }
  }, [contact]);

  const openCamera = async () => {
    launchCamera({mediaType: 'photo'}, result => {
      if (result?.assets) {
        setImage(result.assets[0].uri);
        navigation.navigate('Scan', {image: result.assets[0].uri});
      }
    });
  };

  const handleScanBusinessCard = () => {
    openCamera();
  };
  const triggerNotification = async () => {
    console.log('clicked');

    (await lead) -
      channel.trigger({eventName: 'lead-event', data: {myName: 'Bob'}});
    Alert.alert('Success', 'Notification triggered successfully');
  };
  return (
    <View style={styles.container}>
      {!contactToBeSaved && (
        <TouchableOpacity
          style={{flexDirection: 'row', marginBottom: 20, marginTop: 10}}
          onPress={() => {
            handleScanBusinessCard();
          }}>
          <MaterialCommunityIcons
            name="line-scan"
            size={20}
            color="#000s"
            style={{marginRight: 10}}
          />
          <Text style={{color: '#000'}}>Scan Business Card</Text>
        </TouchableOpacity>
      )}

      {/* <TouchableOpacity
        onPress={triggerNotification}
        style={{backgroundColor: '#023465', padding: 10, borderRadius: 5}}>
        <Text style={{color: 'black'}}>Send Notification</Text>
      </TouchableOpacity> */}
      <TextInput
        style={styles.input}
        placeholder="Name"
        value={name}
        placeholderTextColor={'#ababab'}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Company"
        placeholderTextColor={'#ababab'}
        value={company}
        onChangeText={setCompany}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        placeholderTextColor={'#ababab'}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Phone"
        value={phone}
        placeholderTextColor={'#ababab'}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <Text>Status</Text>
      <DropDownPicker
        open={statusOpen} // Control dropdown open state
        value={status}
        zIndex={6}
        items={statusItems}
        setOpen={setStatusOpen} // Toggle dropdown visibility
        setValue={setStatus}
        placeholder="Select Status"
        containerStyle={styles.dropdown}
        style={styles.dropdownInput} // Custom input styles
        dropDownContainerStyle={styles.dropdownStyle} // Dropdown list styles
      />

      <Text>Source</Text>
      <DropDownPicker
        open={sourceOpen} // Control dropdown open state
        value={source}
        zIndex={5}
        items={sourceItems}
        setOpen={setSourceOpen} // Toggle dropdown visibility
        setValue={setSource}
        placeholder="Select Source"
        containerStyle={styles.dropdown}
        style={styles.dropdownInput} // Custom input styles
        dropDownContainerStyle={styles.dropdownStyle} // Dropdown list styles
      />
      <Text>Assigned to</Text>
      <DropDownPicker
        open={assignedOpen} // Control dropdown open state
        value={assigned}
        zIndex={4}
        items={assignedItems}
        setOpen={setAssignedOpen} // Toggle dropdown visibility
        setValue={setAssigned}
        placeholder="Select Assigned"
        containerStyle={styles.dropdown}
        style={styles.dropdownInput} // Custom input styles
        dropDownContainerStyle={styles.dropdownStyle} // Dropdown list styles
      />
      <TouchableOpacity
        onPress={handleSave}
        style={{backgroundColor: '#000', padding: 10, borderRadius: 5}}>
        <Text style={{color: '#fff', textAlign: 'center'}}>Save</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 16,
  },
  input: {
    height: 40,
    marginBottom: 20,
    borderBottomColor: '#000',
    borderBottomWidth: 1,
    color: '#000',
    paddingLeft: 8,
    // backgroundColor: '#f5f5f5',
    backgroundColor: 'white',
    borderRadius: 8, // Add rounded corners
  },
  dropdown: {
    marginBottom: 20,
  },
  dropdownStyle: {
    backgroundColor: '#fff', // Match background with input
    borderRadius: 8,
    borderWidth: 0, // Remove border
    shadowColor: 'transparent', // Remove shadow
  },
  dropdownInput: {
    backgroundColor: 'white',
    borderWidth: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#ababab', // Set bottom border color
  },
});

export default AddContact;
