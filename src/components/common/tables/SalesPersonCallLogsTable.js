import React from 'react';
import {FlatList, ScrollView, StyleSheet, Text, View} from 'react-native';
import {FONTS} from '../../../assets/theme/Theme';

const callLogsTableData = [
  {
    id: 1,
    idNo: '400234',
    dateAndTime: '21-03-24 / 10:26:23',
    callFrom: 'Vipul',
    company: 'California Media',
    location: 'dubai',
    country: 'UAE',
  },
  {
    id: 2,
    idNo: '400236',
    dateAndTime: '21-03-24 / 10:26:23',
    callFrom: 'Vipul',
    company: 'California Media',
    location: 'dubai',
    country: 'UAE',
  },
  {
    id: 3,
    idNo: '400239',
    dateAndTime: '21-03-24 / 10:26:23',
    callFrom: 'Vipul Vipul Vipul Vipul',
    company: 'California Media',
    location: 'dubai',
    country: 'UAE',
  },
];

const SalesPersonCallLogsTable = () => {
  return (
    <ScrollView horizontal={true}>
      <View style={styles.container}>
            <View style={styles.headerRow}>
              <Text style={styles.headerCell}>Id No#</Text>
              <Text style={styles.headerCell}>Date & Time</Text>
              <Text style={styles.headerCell}>Call From</Text>
              <Text style={styles.headerCell}>Call to</Text>
              <Text style={styles.headerCell}>Location</Text>
              <Text style={styles.headerCell}>Country</Text>
            </View>
        <FlatList
          data={callLogsTableData}
          keyExtractor={item => item.id.toString()}
          renderItem={({item}) => (
            <View style={styles.row}>
              <Text style={styles.cell}>{item.idNo}</Text>
              <Text style={styles.cell}>{item.dateAndTime}</Text>
              <Text style={styles.cell}>{item.callFrom}</Text>
              <Text style={styles.cell}>{item.company}</Text>
              <Text style={styles.cell}>{item.location}</Text>
              <Text style={styles.cell}>{item.country}</Text>
            </View>
          )}
        />
      </View>
    </ScrollView>
  );
};

export default SalesPersonCallLogsTable;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
  },
  row: {
    flexDirection: 'row',
  },
  headerCell: {
    width: 120,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E7ECF4',
    textAlign: 'center',
    color:'#475467',
    fontSize:12,
    fontFamily:FONTS.PlusJakartaSansMedium500,
    backgroundColor: '#f8fafb',
  },
  cell: {
    width: 120,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E7ECF4',
    textAlign: 'center',
    color:'#475467',
    fontSize:12,
    fontFamily:FONTS.PlusJakartaSansMedium500
  },
});
