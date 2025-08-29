import React, {useEffect, useRef, useState} from 'react';
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {Responsive} from '../../../assets/theme/Layout';
import {COLORS, FONTS} from '../../../assets/theme/Theme';
import Icons from '../../../constants/Icons';
import SalesContactSummaryRenders from '../../../components/flatListRenders/Sales/SalesContactSummaryRenders';
import {Dropdown} from 'react-native-element-dropdown';
import ApplicationDatePicker from '../../../components/inputs/ApplicationDatePicker';
import ApplicationDropdown from '../../../components/inputs/ApplicationDropdown';
import SalesPersonContactsTable from '../../../components/common/tables/SalesPersonContactsTable';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {getAllData} from '../../../redux/slice/contactsTableSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Feather from 'react-native-vector-icons/Feather';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';

const dropdownData = [
  {label: 'Item 1', value: '1'},
  {label: 'Item 2', value: '2'},
  {label: 'Item 3', value: '3'},
  {label: 'Item 4', value: '4'},
  {label: 'Item 5', value: '5'},
  {label: 'Item 6', value: '6'},
  {label: 'Item 7', value: '7'},
  {label: 'Item 8', value: '8'},
];
const paginationData = [
  {label: '20', value: '1'},
  {label: '25', value: '2'},
  {label: '30', value: '3'},
  {label: '35', value: '4'},
];

const SalesPersonContacts = ({userInfo}) => {
  const [showContactsSummary, setShowContactsSummary] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [value, setValue] = useState(null);
  const [filterSource, setFilterSource] = useState(null);
  const [value3, setValue3] = useState(null);
  const [value4, setValue4] = useState(null);
  const [value5, setValue5] = useState(null);
  const [user, setUser] = useState(null);
  const [contactsTableData, setContactsTableData] = useState([]);
  const [sources, setSources] = useState([]);
  const [status, setStatus] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [localUserInfo, setLocalUserInfo] = useState(null);
  const navigation = useNavigation();
  const {contacts} = useSelector(state => state.contactsTable);
  useEffect(() => {
    const fetchUserInfo = async () => {
      const userInfo = await getLocalUserInfo();

      setLocalUserInfo(userInfo);
    };

    fetchUserInfo();
  }, []);

  const contactSummaryData =
    contacts.data && Array.isArray(contacts.data)
      ? Object.values(
          contacts.data.reduce((acc, contact) => {
            const statusName = contact.status;
            if (!acc[statusName]) {
              acc[statusName] = {
                id: String(Object.keys(acc).length + 1),
                name: statusName,
                count: 0,
              };
            }
            acc[statusName].count += 1;
            return acc;
          }, {}),
        ).map(item => ({...item, count: String(item.count)}))
      : [];

  const getLocalUserInfo = async () => {
    try {
      const userInfoString = await AsyncStorage.getItem('userInfo');
      if (userInfoString) {
        const userInfo = JSON.parse(userInfoString);
        return userInfo;
      } else {
        console.log('No user info found in storage.');
        return null;
      }
    } catch (error) {
      console.error('Error retrieving userInfo:', error);
      return null;
    }
  };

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

  const handleOnPress = () => {
    setShowContactsSummary(!showContactsSummary);
  };

  const handleFilter = () => {
    setShowFilter(!showFilter);
  };

  const handleNewContact = () => {
    navigation.navigate('AddContact');
  };

  return (
    <>
      {/* <Header title={'Contacts'} back={true} /> */}
      <ScrollView contentContainerStyle={styles.container}>
        <TouchableOpacity
          onPress={handleNewContact}
          activeOpacity={0.6}
          style={styles.newContactBox}>
          <Text style={styles.newContact}>+ New Contact</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.outerFlex}
          onPress={handleOnPress}>
          <View style={styles.innerFlex}>
            <Feather
              name="phone-call"
              size={20}
              color="#000"
              style={{marginRight: 10}}
            />
            <Text style={styles.contactsSummaryText}>Contacts Summary</Text>
          </View>
          {showContactsSummary ? (
            <MaterialIcons name="keyboard-arrow-up" color="#000" size={20} />
          ) : (
            <MaterialIcons name="keyboard-arrow-down" color="#000" size={20} />
          )}
        </TouchableOpacity>

        {showContactsSummary && (
          <View style={styles.contactsSummary}>
            <Text style={styles.contactsSummaryBlue}>Contacts Summary</Text>
            <FlatList
              data={contactSummaryData}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <SalesContactSummaryRenders item={item} />
              )}
              ItemSeparatorComponent={
                <View
                  style={{
                    borderBottomWidth: 1,
                    borderBottomColor: '#EBEDF3',
                    paddingBottom: Responsive.height(8),
                    marginBottom: Responsive.height(12),
                  }}
                />
              }
            />
          </View>
        )}

        {/* <View style={styles.filterByBox}>
          <TouchableOpacity
            activeOpacity={0.6}
            style={styles.touchableStyle}
            onPress={handleFilter}>
            <View style={styles.innerFlex}>
              <Image source={Icons.filterIcon} style={styles.filterIcon} />
              <Text style={styles.filterByText}>Filter By</Text>
            </View>

            {showFilter ? (
              <Image source={Icons.arrowUpBlue} style={styles.downArrowBlue} />
            ) : (
              <Image
                source={Icons.downArrowBlue}
                style={styles.downArrowBlue}
              />
            )}
          </TouchableOpacity>
          {showFilter && <View style={styles.hr1} />}
          {showFilter && (
            <View>
              <View style={styles.pH16}>
                <ApplicationDropdown
                  value={value}
                  dropdownData={status}
                  setValue={setValue}
                  placeholder={'Confirmation of interest, Reminder, Ar..'}
                />
              </View>
              <View style={styles.hr1} />

              <View style={styles.pH16}>
                <ApplicationDropdown
                  value={filterSource}
                  dropdownData={sources}
                  setValue={setFilterSource}
                  placeholder={'Source'}
                />
              </View>

              <View style={styles.hr1} />

              <View style={styles.pH16}>
                <ApplicationDropdown
                  value={value4}
                  dropdownData={dropdownData}
                  setValue={setValue4}
                  placeholder={'Last Contracted'}
                />
              </View>
              <View style={styles.hr1} />

              <View style={styles.datePickerContainer}>
                <ApplicationDatePicker
                  datePickerContainerStyle={styles.datePicker}
                  placeholder={'mm/dd/yy'}
                  label={'Start Date'}
                />
                <ApplicationDatePicker
                  datePickerContainerStyle={styles.datePicker}
                  placeholder={'mm/dd/yy'}
                  label={'End Date'}
                />
              </View>

              <TouchableOpacity
                activeOpacity={0.6}
                onPress={() => {
                  console.log('filter cleared');
                }}
                style={styles.clearFilterBox}>
                <Text style={styles.clearFilterText}>Clear Filter</Text>
              </TouchableOpacity>
            </View>
          )}
        </View> */}

        <View style={styles.tableMainContainer}>
          <View style={styles.searchPaginationFlex}>
            <View style={styles.searchBarContainer}>
              <Image source={Icons.searchIcon} style={styles.searchIcon} />
              <TextInput
                style={styles.searchBar}
                placeholder="Search..."
                placeholderTextColor="#999"
                onChangeText={text => setSearchQuery(text)}
                value={searchQuery}
              />
            </View>
            {/* <View style={styles.paginationContainer}>
              <ApplicationDropdown
                value={value}
                dropdownStyle={styles.paginationDropdown}
                dropdownData={paginationData}
                setValue={setValue}
                height={'36'}
                placeholder={'25'}
                search={false}
              />
            </View> */}
          </View>
          <View style={styles.hr1} />
          <SalesPersonContactsTable searchQuery={searchQuery} />
        </View>
      </ScrollView>
    </>
  );
};

export default SalesPersonContacts;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Responsive.width(16),
    backgroundColor: '#f8fbfb',
    flex: 1,
    paddingTop: Responsive.height(16),
  },
  newContactBox: {
    backgroundColor: '#000',
    paddingVertical: Responsive.height(8),
    borderRadius: 4,
    marginBottom: Responsive.height(16),
  },
  newContact: {
    color: '#fff',
    alignSelf: 'center',
    fontSize: 14,
    lineHeight: 16,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
  },
  phoneBlue: {
    width: 18,
    height: 18,
    marginRight: Responsive.width(8),
  },
  contactsSummaryText: {
    color: '#000',
    fontSize: 16,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
  },
  innerFlex: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  downArrowBlue: {
    width: 20,
    height: 20,
  },
  outerFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Responsive.height(12),
    paddingHorizontal: Responsive.width(16),
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    marginBottom: Responsive.height(16),
  },
  contactsSummary: {
    paddingHorizontal: Responsive.width(16),
    paddingVertical: Responsive.height(16),
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    marginBottom: Responsive.height(16),
  },
  contactsSummaryBlue: {
    color: '#000',
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    fontSize: 14,
    marginBottom: Responsive.height(12),
    alignSelf: 'center',
  },
  filterByText: {
    color: COLORS.goldColor,
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
  },
  filterByBox: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    marginBottom: Responsive.height(16),
  },
  filterIcon: {
    width: 18,
    height: 18,
    marginRight: Responsive.width(8),
  },
  touchableStyle: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingVertical: Responsive.height(12),
    paddingHorizontal: Responsive.width(16),
  },
  hr1: {
    backgroundColor: '#eaecf0',
    // backgroundColor: 'red',
    marginBottom: Responsive.height(12),
    height: 1,
  },
  clearFilterText: {
    color: COLORS.white,
    alignSelf: 'center',
    fontSize: 14,
    lineHeight: 14,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
  },
  clearFilterBox: {
    backgroundColor: '#D20000',
    paddingVertical: Responsive.height(10),
    paddingHorizontal: Responsive.width(18),
    width: 130,
    alignSelf: 'flex-end',
    borderRadius: 4,
    marginRight: Responsive.width(16),
    marginBottom: Responsive.height(12),
  },
  datePickerContainer: {
    paddingHorizontal: Responsive.width(16),
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginTop:Responsive.height(12)
  },
  datePicker: {
    flex: 0.48,
  },
  tableMainContainer: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: '#EAECF0',
    borderRadius: 8,
    paddingVertical: Responsive.height(12),
    flex:1
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#D0D5DD',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Responsive.width(12),
    backgroundColor: COLORS.white,
    height: Responsive.height(36),
    marginBottom: Responsive.height(10),
    flex: 0.7,
  },
  searchBar: {
    flex: 1,
    paddingLeft: Responsive.width(10),
    fontSize: 16,
    height: 45,
    color: '#999',
  },
  searchIcon: {
    width: 20,
    height: 20,
  },
  paginationContainer: {
    flex: 0.3,
  },
  searchPaginationFlex: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // alignItems: 'center',
    paddingHorizontal: Responsive.width(16),
  },
  paginationDropdown: {
    marginRight: 0,
    marginLeft: Responsive.width(10),
    height: Responsive.height(36),
  },
  pH16: {
    paddingHorizontal: Responsive.width(16),
  },
});
