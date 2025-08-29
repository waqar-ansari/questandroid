import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {Dropdown} from 'react-native-element-dropdown';
import {Responsive} from '../../assets/theme/Layout';
import {FONTS} from '../../assets/theme/Theme';

const ApplicationDropdown = ({
  dropdownData,
  value,
  setValue,
  placeholder,
  searchPlaceholder,
  search,
  dropdownStyle,
  label,
  compulsary
}) => {
  return (
    <>
      {label&&<View style={styles.labelContainer}>
        <Text style={styles.label}>{label}</Text>
        {compulsary && <Text style={styles.redStar}> *</Text>}
      </View>}
      <Dropdown
        style={[styles.dropdown, dropdownStyle]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={dropdownData}
        search={search}
        itemTextStyle={{color:'#344054'}}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={placeholder}
        searchPlaceholder={searchPlaceholder}
        value={value}
        onChange={item => {
          setValue(item.label);
        }}
      />
    </>
  );
};

export default ApplicationDropdown;

const styles = StyleSheet.create({
  dropdown: {
    height: Responsive.height(50),
    // marginHorizontal: Responsive.width(16),
    marginBottom: Responsive.height(12),
    borderColor: '#E7ECF4',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: Responsive.width(16),
    backgroundColor: '#f8fafb',
  },
  icon: {
    marginRight: 5,
  },
  placeholderStyle: {
    fontSize: 12,
    fontFamily:FONTS.PlusJakartaSansRegular400,
    color:'#1F1F1F'
  },
  selectedTextStyle: {
    fontSize: 12,
    fontFamily:FONTS.PlusJakartaSansRegular400,
    color:'#1F1F1F'
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: 16,
  },
  label: {
    color: '#475467',
    fontSize: 14,
    fontFamily: FONTS.PlusJakartaSansMedium500,
    marginBottom: Responsive.height(4),
  },
  labelContainer:{
    flexDirection:'row'
  },
  redStar:{
    color:'#D20000'
  }
});
