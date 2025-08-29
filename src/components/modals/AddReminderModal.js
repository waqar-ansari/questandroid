import React, {useEffect, useState} from 'react';
import {
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
  Image,
} from 'react-native';
import ApplicationInput from '../inputs/ApplicationInput';
import ApplicationDropdown from '../inputs/ApplicationDropdown';
import {Button40W} from '../buttons/ApplicationButton';
import ApplicationDatePicker from '../inputs/ApplicationDatePicker';
import {Responsive} from '../../assets/theme/Layout';
import {COLORS, FONTS} from '../../assets/theme/Theme';
import Icons from '../../constants/Icons';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AddReminderModal = ({modalVisible, closeModal, setSaveData,saveData }) => {
  const [eventName, setEventName] = useState('');
  const [eventDescription, setEventDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [notification, setNotification] = useState(null);
  const [user, setUser] = useState(null);
  const [isPublic, setIsPublic] = useState(false); // assuming switch or checkbox for public setting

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
    getLocalData();
  }, []);

  const dropdownData = [
    {label: '10', value: '10'},
    {label: '20', value: '20'},
    {label: '30', value: '30'},
    {label: '60', value: '60'},
  ];

  const handleSave = async () => {
    const formatDate = (date) => {
      const d = new Date(date);
      
      if (isNaN(d.getTime())) {
        console.log("Invalid date, setting default.");
        return '01-01-2024';
      }
  
      const day = String(d.getDate()).padStart(2, '0');
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const year = d.getFullYear();
      return `${day}-${month}-${year}`;
    };
  

    const formattedStartDate = formatDate(startDate);
  
    const formData = new FormData();
    formData.append('staffid', user?.data?.staffid || '');
    formData.append('event_name', eventName);
    formData.append('event_desc', eventDescription);
    formData.append('start_date', formattedStartDate);
    formData.append('notificaction', notification || '30');
    formData.append('is_public', '0');
    formData.append('event_id', '0');
    formData.append('end_date', '');
    formData.append('event_color', '#000');
  
    try {
      const response = await fetch(
        'https://questrealestatecrm.com/admin/api_controller/manage_event',
        // 'https://crm.questrealestate.ae/admin/api_controller/manage_event',
        {
          method: 'POST',
          headers: {
            Authorization: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
            // 'Content-Type': 'multipart/form-data',
          },
          body: formData,
        }
      );
  
      const data = await response.json();
  
      if (data.code === 200) {
        alert('Event added successfully');
        setSaveData(!saveData)
        closeModal();
      } else {
        alert(`Error: ${data.message}`);
      }
    } catch (error) {
      console.error('Error during API request:', error);
      alert('An error occurred while saving the event');
    }
  };

  

  const handleNameChange = value => {
    setEventName(value);
  };

  const handleDescriptionChange = value => {
    setEventDescription(value);
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={closeModal}>
      <TouchableWithoutFeedback onPress={closeModal}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContainer}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Add New Event</Text>
                <TouchableOpacity activeOpacity={0.6} onPress={closeModal}>
                  <Image source={Icons.crossIcon} style={styles.crossIcon} />
                </TouchableOpacity>
              </View>
              <View style={styles.hr1} />
              <View style={styles.modalBody}>
                {/* Event Name Input */}
                <ApplicationInput
                  label={'Event Name'}
                  compulsary
                  placeholderText={'Event Name'}
                  value={eventName}
                  onchange={handleNameChange}
                />
                <ApplicationInput
                  label={'Event Description'}
                  placeholderText={'Event Description'}
                  value={eventDescription}
                  onchange={handleDescriptionChange}
                />
                {/* Event Start Date Picker */}
                <View style={styles.calendarFlex}>
                  <View style={styles.calendarInputContainer}>
                    <ApplicationDatePicker
                      label={'Start Date'}
                      placeholder={'mm/dd/yy'}
                      value={startDate}
                      onChange={setStartDate}
                    />
                  </View>
                </View>
                {/* Notification Dropdown */}
                <ApplicationDropdown
                  value={notification}
                  compulsary
                  label={'Notification'}
                  dropdownData={dropdownData}
                  setValue={setNotification}
                  placeholder={'30'}
                />
                <View
                  style={{flexDirection: 'row', justifyContent: 'flex-end'}}>
                  <Button40W
                    content={'Save'}
                    ButtonStyle={{
                      paddingHorizontal: Responsive.width(18),
                      paddingVertical: Responsive.height(8),
                      marginTop: Responsive.height(16),
                      width: 118,
                    }}
                    onPress={handleSave}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default AddReminderModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: 400,
    backgroundColor: 'white',
    borderRadius: 12,
    paddingVertical: Responsive.height(12),
    borderWidth: 1,
    borderColor: '#EAECF0',
  },
  modalTitle: {
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.goldColor,
  },
  calendarInputContainer: {
    flex: 1,
  },
  crossIcon: {
    width: 18,
    height: 18,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Responsive.width(16),
  },
  hr1: {
    height: 1,
    backgroundColor: '#eaecf0',
    marginVertical: Responsive.height(12),
  },
  modalBody: {
    paddingHorizontal: Responsive.width(16),
  },
  calendarFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
