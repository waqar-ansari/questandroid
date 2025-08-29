import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {FONTS} from '../../../assets/theme/Theme';

const SalesContactSummaryRenders = ({item}) => {
  return (
    <View style={styles.flexBox}>
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.count}>{item.count}</Text>
    </View>
  );
};

export default SalesContactSummaryRenders;

const styles = StyleSheet.create({
  flexBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  name: {
    color: '#475467',
    fontFamily: FONTS.PlusJakartaSansRegular400,
    fontSize: 14,
  },
  count: {
    color: '#1F1F1F',
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansBold700,
  },
});
