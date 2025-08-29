import React, {useEffect, useState} from 'react';
import {
  FlatList,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {getAllData} from '../../../redux/slice/contactsTableSlice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FeatherIcon from 'react-native-vector-icons/Feather';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import Entypo from 'react-native-vector-icons/Entypo';
import AntDesign from 'react-native-vector-icons/AntDesign';
import {useNavigation} from '@react-navigation/native';

const SalesPersonContactsTable = ({filterSource, searchQuery}) => {
  const {contacts} = useSelector(state => state.contactsTable);
  const [activeSubMenuId, setActiveSubMenuId] = useState(null); // Track active submenu
  const [user, setUser] = useState(null);
  const [sortOrder, setSortOrder] = useState(null); // `null` indicates the default order from API
  const dispatch = useDispatch();
  const [sortColumn, setSortColumn] = useState(null);
  const navigation = useNavigation();

  const filteredData = (contacts?.data || []).filter(contact => {
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    return (
      contact.name?.toLowerCase().includes(query) ||
      contact.email?.toLowerCase().includes(query) ||
      contact.id?.toString().toLowerCase().includes(query) ||
      contact.phonenumber?.toLowerCase().includes(query) ||
      contact.lastContacted?.toLowerCase().includes(query)
    );
  });

  const sortData = data => {
    if (!sortColumn || !sortOrder) return data;

    return data.sort((a, b) => {
      let aValue = a[sortColumn];
      let bValue = b[sortColumn];

      // Only parse the date columns (lastcontact, dateadded)
      if (sortColumn === 'lastcontact' || sortColumn === 'dateadded') {
        // Use the parseCustomDate function to handle custom date formats
        aValue = parseCustomDate(aValue);
        bValue = parseCustomDate(bValue);
      }

      // Handle cases where the value is null or undefined
      if (aValue === null) aValue = ''; // for non-date columns, treat null as empty string
      if (bValue === null) bValue = '';

      // Handle sorting for non-date columns (numbers or strings)
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        // Sort lexicographically for strings
        if (sortOrder === 'asc') {
          return aValue.localeCompare(bValue);
        } else {
          return bValue.localeCompare(aValue);
        }
      } else if (typeof aValue === 'number' && typeof bValue === 'number') {
        // Sort numerically for numbers
        if (sortOrder === 'asc') {
          return aValue - bValue;
        } else {
          return bValue - aValue;
        }
      } else {
        // Handle other cases (dates are already handled)
        if (sortOrder === 'asc') {
          return aValue - bValue;
        } else {
          return bValue - aValue;
        }
      }
    });
  };

  const parseCustomDate = dateStr => {
    // Match the date in the format "DD MMMM, YYYY"
    const datePattern = /^(\d{2})\s([a-zA-Z]+),\s(\d{4})$/;
    const match = dateStr.match(datePattern);

    if (match) {
      const day = match[1];
      const month = match[2];
      const year = match[3];

      // List of months in order to convert month names to numbers
      const monthNames = [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
      ];

      // Find the zero-indexed month number
      const monthIndex = monthNames.indexOf(month);

      if (monthIndex !== -1) {
        // Return the corresponding Date object
        return new Date(year, monthIndex, day);
      }
    }

    // Return an invalid date if the format is not recognized
    return new Date(0); // Invalid date, return epoch
  };

  const handleSort = column => {
    if (sortColumn === column) {
      // Cycle through: ascending → descending → unsorted
      if (sortOrder === 'asc') {
        setSortOrder('desc');
      } else if (sortOrder === 'desc') {
        setSortOrder(null);
      } else {
        setSortOrder('asc');
      }
    } else {
      // Sort by a new column
      setSortColumn(column);
      setSortOrder('asc');
    }
  };

  const sortedData = sortData(filteredData);

  const fetchLatestData = async () => {
    try {
      const localUserData = await AsyncStorage.getItem('userInfo');
      if (localUserData && localUserData.trim() !== '') {
        const parsedData = JSON.parse(localUserData);
        // Dispatch Redux action to fetch updated data
        dispatch(
          getAllData({
            localUserData: parsedData.data.staffid,
            is_admin: parsedData.data.admin,
          }),
        );
        setUser(parsedData); // Update user state if needed
      }
    } catch (error) {
      console.log('Error:', error);
    } finally {
    }
  };

  const handlePhoneCall = phoneNumber => {
    const phoneUrl = `tel:${phoneNumber}`;
    Linking.openURL(phoneUrl).catch(err =>
      console.error('Failed to make a call:', err),
    );
  };

  const openWhatsApp = phoneNumber => {
    const url = `whatsapp://send?phone=${phoneNumber}`;
    Linking.openURL(url).catch(err =>
      console.error('Error opening WhatsApp', err),
    );
  };

  const handleManageContact = id => {
    setActiveSubMenuId(activeSubMenuId === id ? null : id); // Toggle the submenu visibility
  };

  const handleEditClick = item => {
    setActiveSubMenuId(null);
    navigation.navigate('EditContact', {contact: item});
  };

  useEffect(() => {
    console.log('Fetching latest data...');

    fetchLatestData(); // Fetch data on component mount
  }, []);

  return (
    <View style={styles.container}>
      {/* Fixed Column */}
      {console.log(sortedData,"sortedData")}
      
      {sortedData.length > 0 ? (
        <>
          <View style={styles.fixedColumn}>
            <Text style={styles.headerCellFixed}>Contact</Text>

            <FlatList
              data={sortedData}
              keyExtractor={item => item.id.toString()}
              initialNumToRender={5}
              renderItem={({item}) => (
                <View style={styles.cellFixed}>
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}>
                    <FeatherIcon
                      name="phone-call"
                      size={20}
                      color="#7a7631"
                      onPress={() => handlePhoneCall(item.phonenumber)}
                      style={{marginRight: 10}}
                    />
                    <FontAwesomeIcon
                      name="whatsapp"
                      size={20}
                      color="#7a7631"
                      onPress={() => openWhatsApp(item.phonenumber)}
                      style={{marginRight: 5}}
                    />
                    <View style={styles.subMenuContainer}>
                      <AntDesign
                        name="edit"
                        size={20}
                        color="#7a7631"
                        onPress={() => handleEditClick(item)}
                        style={{marginRight: 5}}
                      />
                    </View>
                  </View>
                </View>
              )}
            />
          </View>

          {/* Scrollable Columns */}
          <ScrollView horizontal style={styles.scrollableArea}>
            <View>
              <View style={styles.headerRow}>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('name')}>
                  <Text style={styles.headerCell}>
                    Name
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'name' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'name' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('company')}>
                  <Text style={styles.headerCell}>
                    Company
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'company' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'company' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('email')}>
                  <Text style={styles.headerCell}>
                    Email
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'email' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'email' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <Text style={styles.headerCell}>Phone Number</Text>
                {/* No sorting */}
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('lead_value')}>
                  <Text style={styles.headerCell}>
                    Lead Value
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'lead_value' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'lead_value' &&
                        sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('assigned')}>
                  <Text style={styles.headerCell}>
                    Assigned to
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'assigned' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'assigned' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('status')}>
                  <Text style={styles.headerCell}>
                    Status
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'status' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'status' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('source')}>
                  <Text style={styles.headerCell}>
                    Source
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'source' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'source' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('lastcontact')}>
                  <Text style={[styles.headerCell, styles.lastContacted]}>
                    Last Contacted
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'lastcontact' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'lastcontact' &&
                        sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  activeOpacity={0.5}
                  onPress={() => handleSort('dateadded')}>
                  <Text style={styles.headerCell}>
                    Date Added
                    <View style={styles.sortIconFlex}>
                      {sortColumn === 'dateadded' && sortOrder === 'asc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-asc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : sortColumn === 'dateadded' && sortOrder === 'desc' ? (
                        <FontAwesomeIcon
                          name="sort-amount-desc"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      ) : (
                        <FontAwesomeIcon
                          name="sort"
                          color="#7a7631"
                          style={styles.ml15}
                        />
                      )}
                    </View>
                  </Text>
                </TouchableOpacity>
              </View>

              <FlatList
                data={sortedData}
                initialNumToRender={5}
                keyExtractor={item => item.id.toString()}
                renderItem={({item}) => {
                  return (
                    <View style={styles.row}>
                      <Text style={styles.cell}>{item.name}</Text>
                      <Text style={styles.cell}>{item.company}</Text>
                      <Text style={styles.cell}>{item.email}</Text>
                      <Text style={styles.cell}>{item.phonenumber}</Text>
                      <Text style={styles.cell}>{item.lead_value}</Text>
                      <Text style={styles.cell}>{item.assigned}</Text>
                      <Text style={styles.cell}>{item.status}</Text>
                      <Text style={styles.cell}>{item.source}</Text>
                      <Text style={[styles.cell, styles.lastContacted]}>
                        {item.lastcontact}
                      </Text>
                      <Text style={styles.cell}>{item.dateadded}</Text>
                    </View>
                  );
                }}
              />
            </View>
          </ScrollView>
        </>
      ) : (
        <View
          style={{
            justifyContent: 'center',
            flex: 1,
            alignItems: 'center',
          }}>
          <Text style={{fontSize:22, fontWeight:600}}>No Contacts to display</Text>
        </View>
      )}
    </View>
  );
};

export default SalesPersonContactsTable;
const styles = StyleSheet.create({
  container: {
    // flexDirection: 'row',
    flex: 1,
  },
  fixedColumn: {
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: '#f8fafb',
    zIndex: 1,
  },
  scrollableArea: {
    marginLeft: 80, // Match fixed column width
  },
  headerRow: {
    flexDirection: 'row',
  },
  row: {
    flexDirection: 'row',
  },
  headerCell: {
    width: 130,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E7ECF4',
    color: '#000',
    textAlign: 'center',
    backgroundColor: '#f8fafb',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  headerCellFixed: {
    width: 90,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E7ECF4',
    color: '#000',
    textAlign: 'center',
    backgroundColor: '#f8fafb',
  },
  cell: {
    width: 130,
    padding: 10,
    height: 55,
    color: '#000',
    borderWidth: 1,
    borderColor: '#E7ECF4',
    justifyContent: 'center',
    textAlign: 'center',
  },
  cellFixed: {
    width: 90,
    height: 55,
    padding: 10,
    borderWidth: 1,
    color: '#000',
    justifyContent: 'center',
    borderColor: '#E7ECF4',
    textAlign: 'center',
  },
  subMenuContainer: {
    marginLeft: 5,
    position: 'relative',
  },
  ml15: {
    marginLeft: 15,
  },
  sortIconFlex: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  lastContacted: {
    width: 145,
  },
});
