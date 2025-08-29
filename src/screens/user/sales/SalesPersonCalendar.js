import React, {useState, useEffect} from 'react';
import {
  StyleSheet,
  Text,
  View,
  RefreshControl,
  TouchableOpacity,
} from 'react-native';
import {Agenda} from 'react-native-calendars';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Responsive} from '../../../assets/theme/Layout';
import {COLORS, FONTS} from '../../../assets/theme/Theme';
import AddReminderModal from '../../../components/modals/AddReminderModal';

const SalesPersonCalendar = () => {
  const [eventsData, setEventsData] = useState([]);
  const [user, setUser] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [saveData, setSaveData] = useState(false);
  const [refreshing, setRefreshing] = useState(false); // State for handling refresh indicator

  const today = new Date().toISOString().split('T')[0];
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const formData = new FormData();
        formData.append('staffid', user.data.staffid);
        formData.append('is_admin', user.data.admin);
        formData.append('date', '12-14-2024');

        const eventsResponse = await fetch(
          'https://questrealestatecrm.com/admin/api_controller/get_events',
          // 'https://crm.questrealestate.ae/admin/api_controller/get_events',
          {
            method: 'POST',
            headers: {
              Authorization:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
            },
            body: formData,
          },
        );

        if (!eventsResponse.ok) {
          throw new Error('data not found');
        }
        const data = await eventsResponse.json();

        const formattedData = formatEventsData(data.data.reminders_data); // Format data
        setEventsData(formattedData); // Set the formatted data
      } catch (error) {
        console.error('Error:', error);
      }
    };

    fetchEvents();
  }, [user, saveData]);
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

  const formatEventsData = events => {
    const formattedEvents = {};

    events.forEach(event => {
      const date = event.start.split(' ')[0]; // Extract date in YYYY-MM-DD format
      if (!formattedEvents[date]) {
        formattedEvents[date] = [];
      }
      formattedEvents[date].push({
        time: event.start.split(' ')[1], // Extract time
        name: event.title || 'No title', // Event title
        data: event.description || 'No description', // Event description
      });
    });

    // Add empty arrays for days without events to avoid loader issues
    const today = new Date().toISOString().split('T')[0];
    if (!formattedEvents[today]) {
      formattedEvents[today] = [];
    }

    return formattedEvents;
  };

  const fetchEvents = async () => {
    try {
      setRefreshing(true); // Start refreshing
      const formData = new FormData();
      formData.append('staffid', user.data.staffid);
      formData.append('is_admin', user.data.admin);
      formData.append('date', '12-14-2024');

      const eventsResponse = await fetch(
        'https://questrealestatecrm.com/admin/api_controller/get_events',
        // 'https://crm.questrealestate.ae/admin/api_controller/get_events',
        {
          method: 'POST',
          headers: {
            Authorization:
              'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
          },
          body: formData,
        },
      );

      
      if (!eventsResponse.ok) {
        throw new Error('Data not found');
      }
      const data = await eventsResponse.json();

      const formattedData = formatEventsData(data.data.reminders_data);
      setEventsData(formattedData); // Set formatted data
    } catch (error) {
      console.error('Error:', error);
      setEventsData({}); // Ensure `eventsData` is not undefined
    } finally {
      setRefreshing(false); // Stop refreshing
    }
  };

  useEffect(() => {
    if (user) {
      fetchEvents();
    }
  }, [user]);

  const renderItem = reservation => {
    return (
      <View style={[styles.item, {height: reservation.height}]}>
        <Text style={{fontSize: 16, color: '#000'}}>{reservation.name}</Text>
        <Text style={{fontSize: 14, color: '#43515c'}}>{reservation.data}</Text>
      </View>
    );
  };

  const renderEmptyData = () => (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 16,
        marginTop: 20,
        backgroundColor: '#f8fbfb',
      }}>
      <Text style={styles.noReminderText}>No Reminder Exists</Text>
      <TouchableOpacity activeOpacity={0.6} onPress={openModal}>
        <View style={styles.addReminderBtn}>
          <Text style={styles.addReminderText}>+ Add Reminder</Text>
        </View>
      </TouchableOpacity>
    </View>
  );

  const rowHasChanged = (r1, r2) => r1.name !== r2.name;
  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };
  return (
    <>
      <Agenda
        items={eventsData || {}}
        selected={today}
        renderItem={renderItem}
        renderEmptyDate={renderEmptyData}
        rowHasChanged={rowHasChanged}
        showClosingKnob
        onRefresh={fetchEvents}
        refreshing={refreshing}
        theme={{
          selectedDayBackgroundColor: COLORS.goldColor,
          selectedDayTextColor: '#fff',
          dotColor: '#023465',
        }}
      />
      <AddReminderModal
        modalVisible={modalVisible}
        closeModal={closeModal}
        setSaveData={setSaveData}
        saveData={saveData}
      />
    </>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: 'white',
    flex: 1,
    borderRadius: 5,
    padding: 10,
    marginRight: 10,
    marginTop: 17,
  },
  emptyDate: {
    height: 15,
    flex: 1,
    paddingTop: 30,
  },
  customDay: {
    margin: 10,
    fontSize: 24,
    color: 'green',
  },
  dayItem: {
    marginLeft: 34,
  },
  noReminderText: {
    fontSize: 16,
    color: '#a0a0a0',
  },
  addReminderBtn: {
    backgroundColor: "#000",
    paddingHorizontal: Responsive.width(12),
    paddingVertical: Responsive.height(8),
    borderRadius: 4,
    marginTop: Responsive.height(16),
    marginHorizontal: Responsive.width(20),
  },
  addReminderText: {
    color: COLORS.white,
    fontSize: 14,
    textAlign: 'center',
    fontFamily: FONTS.PlusJakartaSansMedium500,
    lineHeight: 16,
  },
});

export default SalesPersonCalendar;
