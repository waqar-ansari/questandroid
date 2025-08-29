import React, {useEffect, useState} from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {Agenda} from 'react-native-calendars';
import {Responsive} from '../../../assets/theme/Layout';
import {COLORS, FONTS} from '../../../assets/theme/Theme';
import AddReminderModal from '../../../components/modals/AddReminderModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Entypo from 'react-native-vector-icons/Entypo';
import {useSelector} from 'react-redux';
import {Pusher} from '@pusher/pusher-websocket-react-native';
// import PushNotification from 'react-native-push-notification';
import notifee from '@notifee/react-native';
const SalesDashboard = () => {
  const [user, setUser] = useState(null);
  const [todayRemindersCount, setTodayRemindersCount] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [dashboardData, setDashboardData] = useState([]);
  const [eventsData, setEventsData] = useState([]);
  const [saveData, setSaveData] = useState(false);
  const navigation = useNavigation();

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
  console.log(user, 'userrrrrr');

  useEffect(() => {
    getLocalData();
  }, []);
  useEffect(() => {
    if (eventsData) {
      const todayDate = new Date().toISOString().split('T')[0];
      const count = eventsData[todayDate]?.length || 0;
      setTodayRemindersCount(count);
    }
  }, [eventsData]);

  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const authenticateAndFetchData = async () => {
      try {
        const formData = new FormData();
        formData.append('staffid', user.data.staffid);
        formData.append('is_admin', user.data.admin);
        formData.append('extension', user.data.extension);

        const dashboardResponse = await fetch(
          'https://questrealestatecrm.com/admin/api_controller/get_dashboard_data',
          // 'https://crm.questrealestate.ae/admin/api_controller/get_dashboard_data',
          {
            method: 'POST',
            headers: {
              Authorization:
                'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ1c2VyIjoiZGNjbWVkaWFfaW52ZXNxX25ldyIsIm5hbWUiOiJkY2NtZWRpYV9pbnZlc3FfbmV3IiwicGFzc3dvcmQiOm51bGwsIkFQSV9USU1FIjoxNzA2NjE4NDk5fQ.G6r9gJklf5UK7JLdkg5FpHH_aU33Owef1U5Ob56UcFw',
            },
            body: formData,
          },
        );

        if (!dashboardResponse.ok) {
          throw new Error('data not found');
        }
        const data = await dashboardResponse.json();
        setDashboardData(data.data);
      } catch (error) {
        console.error('Error:', error);
      }
    };

    authenticateAndFetchData();
  }, [user]);

  // useEffect(() => {
  //   const setupPusher = async () => {
  //     try {
  //       const pusher = Pusher.getInstance();

  //       await pusher.init({
  //         apiKey: '857334375fa04e381834',
  //         cluster: 'ap2',
  //       });

  //       await pusher.connect();
  //       console.log('Pusher connected');
  //       const myChannel = await pusher.subscribe({
  //         channelName: 'my-channel2',
  //         onEvent: event => {
  //           console.log(`Received event: ${JSON.stringify(event)}`);
  //           if (event.eventName === 'my-new-event') {
  //             try {

  //               const eventData = JSON.parse(event.data);

  //               Alert.alert('Notification', eventData.message);
  //             } catch (error) {
  //               console.error('Error parsing event data:', error);
  //             }
  //           }
  //         },
  //       });
  //       console.log('Subscribed to channel:', myChannel);
  //     } catch (error) {
  //       console.error('Pusher setup error:', error);
  //     }
  //   };

  //   setupPusher();
  // }, []);
  useEffect(() => {
    // Create a notification channel with Notifee
    const createNotificationChannel = async () => {
      console.log(notifee.AndroidImportance, 'notifee.AndroidImportance');
      try {
        console.log('Notification channel starts creating ...');
        await notifee.createChannel({
          id: 'lead',
          name: 'Notification Channel',
          description: 'Channel for notifications',
          sound: 'default',
          importance: 4,
          vibration: true,
        });
        console.log('Notification channel created');
      } catch (error) {
        console.error('Error creating notification channel:', error);
      }
    };

    createNotificationChannel();
    console.log(notifee, 'notifee');

    const setupPusher = async () => {
      try {
        const pusher = Pusher.getInstance();

        await pusher.init({
          apiKey: '857334375fa04e381834',
          cluster: 'ap2',
        });

        await pusher.connect();
        console.log('Pusher connected');

        const myChannel = await pusher.subscribe({
          channelName: 'lead-channel',
          onEvent: event => {
            if (event.eventName === 'lead-event') {
              try {
                const eventData = JSON.parse(event.data);
                console.log(eventData, 'eventData');

                // Display the notification with Notifee
                // Alert.alert('Notification', eventData.message);
                notifee.displayNotification({
                  title: 'New Notification',
                  body: eventData.message,
                  android: {
                    channelId: 'lead',
                    color: 'blue',
                  },
                });
              } catch (error) {
                console.error('Error parsing event data:', error);
              }
            }
          },
        });
        console.log('Subscribed to channel:', myChannel);
      } catch (error) {
        console.error('Pusher setup error:', error);
      }
    };

    setupPusher();
  }, []);

  const requestPermission = async () => {
    const settings = await notifee.requestPermission();
    if (settings.granted) {
      console.log('Notification permission granted');
    } else {
      console.log('Notification permission denied');
    }
  };

  useEffect(() => {
    requestPermission();
  }, []);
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

  const openModal = () => {
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
  };

  const renderItem = item => (
    <View style={styles.item}>
      <Text style={styles.itemText}>{item.name}</Text>
      <Text style={styles.itemData}>{item.data}</Text>
    </View>
  );

  const renderEmptyData = () => (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: Responsive.height(16),
        backgroundColor: '#f8fbfb',
      }}>
      <Text style={styles.noReminderText}>No reminders exist</Text>
    </View>
  );

  const rowHasChanged = (r1, r2) => {
    return r1.name !== r2.name;
  };
  const formatEventsData = events => {
    const formattedEvents = {};

    events.forEach(event => {
      const date = event.start.split(' ')[0];
      if (!formattedEvents[date]) {
        formattedEvents[date] = [];
      }
      formattedEvents[date].push({
        time: event.start.split(' ')[1],
        name: event.title || 'No title',
        data: event.description || 'No description',
      });
    });

    return formattedEvents;
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.flexContainer}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View
            style={{
              padding: 10,
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              borderRadius: 5,
              marginRight: 15,
              justifyContent: 'center', // Centers content vertically
              alignItems: 'center', // Centers content horizontally
            }}>
            <Feather name="phone" size={20} color="#fff" />
          </View>

          <View style={styles.innerFlex}>
            <Text style={styles.containerText}>Number Of Contacts</Text>
            <Text style={styles.containerNumber}>
              {dashboardData?.total_masking_data}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() =>
            navigation.navigate('Contacts', {screen: 'SalesPersonContacts'})
          }
          style={[styles.flexBtnContainer, styles.startCallingBtn]}>
          <Text style={[styles.flexBtnText]}>See All</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.flexContainer}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          {/* <Image source={Icons.reminder} style={styles.iconStyles} /> */}
          <View
            style={{
              padding: 10,
              backgroundColor: 'rgba(122, 118, 49,0.7)',
              borderRadius: 5,
              marginRight: 15,
              justifyContent: 'center', // Centers content vertically
              alignItems: 'center', // Centers content horizontally
            }}>
            <Entypo name="bell" size={20} color="#fff" />
          </View>
          <View style={styles.innerFlex}>
            <Text style={styles.containerText}>Today's Reminders</Text>
            <Text style={styles.containerNumber}>{todayRemindersCount}</Text>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() =>
            navigation.navigate('Calendar', {screen: 'SalesPersonCalendar'})
          }
          style={[styles.flexBtnContainer, styles.reminderBtn]}>
          <Text style={styles.flexBtnText}>View Reminder</Text>
        </TouchableOpacity>
      </View>

      {/* 
      <View style={{flex:1, borderWidth:1,borderColor:'red'}}>
        <WebView
          source={{ uri: 'https://myqr.ae/whatlyportal/' }}
          style={{flex:1, height:400}}
        />
      </View> */}

      <View style={styles.calendarContainer}>
        <Agenda
          items={eventsData}
          renderDay={() => null}
          selected={today}
          renderItem={renderItem}
          showOnlySelectedDayItems
          renderEmptyData={renderEmptyData}
          rowHasChanged={rowHasChanged}
          showClosingKnob={true}
          theme={{
            selectedDayBackgroundColor: '#7a7631',
            selectedDayTextColor: '#fff',
            dotColor: '#000',
          }}
        />
        <View style={{paddingTop: 20}}></View>
        <TouchableOpacity activeOpacity={0.6} onPress={openModal}>
          <View style={styles.addReminderBtn}>
            <Text style={styles.addReminderText}>+ Add Reminder</Text>
          </View>
        </TouchableOpacity>
      </View>
      <AddReminderModal
        modalVisible={modalVisible}
        closeModal={closeModal}
        setSaveData={setSaveData}
        saveData={saveData}
      />
    </ScrollView>
  );
};

export default SalesDashboard;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f8fbfb',
    paddingTop: Responsive.height(16),
  },
  calendarContainer: {
    flex: 1,
    height: '100%',
  },
  item: {
    backgroundColor: 'white',
    flex: 1,
    borderRadius: 5,
    padding: 10,
    marginTop: 25,
    marginHorizontal: 20,
    marginBottom:20,
  },
  itemText: {
    fontSize: 16,
    color: 'black',
  },
  itemData: {
    fontSize: 14,
    color: '#43515c',
  },
  emptyDate: {
    height: 15,
    flex: 1,
    paddingTop: 30,
  },
  iconStyles: {
    width: 50,
    height: 50,
    marginRight: Responsive.width(12),
  },
  flexContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D0D5DD',
    marginHorizontal: Responsive.width(16),
    marginBottom: Responsive.height(16),
    paddingHorizontal: Responsive.width(12),
    paddingVertical: Responsive.height(8),
    justifyContent: 'space-between',
  },
  containerText: {
    color: '#1F1F1F',
    fontSize: 12,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
  },
  containerNumber: {
    color: '#1F1F1F',
    fontSize: 20,
    fontFamily: FONTS.PlusJakartaSansBold700,
  },
  flexBtnText: {
    color: COLORS.white,
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    lineHeight: 15,
  },
  flexBtnContainer: {
    width: Responsive.width(140),
    paddingVertical: Responsive.height(8),
    paddingHorizontal: Responsive.width(18),
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  startCallingBtn: {
    backgroundColor: '#000',
  },
  reminderBtn: {
    backgroundColor: '#7a7631',
  },
  callLogsBtn: {
    backgroundColor: '#01CB87',
  },
  addReminderBtn: {
    backgroundColor: '#000',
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
  noReminderText: {
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: '#475467',
  },
  time: {
    color: '#00bbf2',
    marginBottom: Responsive.height(15),
  },
});
