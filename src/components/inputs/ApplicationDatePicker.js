import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { Responsive } from '../../assets/theme/Layout';
import { FONTS } from '../../assets/theme/Theme';
import Icons from '../../constants/Icons';

const ApplicationDatePicker = ({
  placeholder = 'Select a date',
  label,
  datePickerContainerStyle,
  onChange,
  value,
}) => {
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState(value ? new Date(value) : null);

  useEffect(() => {
    // Sync internal state with value prop
    if (value) {
      setDate(new Date(value));
    }
  }, [value]);

  const formatDate = (date) => {
    if (!date) return '';
    // Format date as mm/dd/yyyy
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  };

  const displayDate = date ? formatDate(date) : placeholder;

  return (
    <>
      <View style={[styles.datePickerContainer, datePickerContainerStyle]}>
        <View style={styles.datePickerLabelContainer}>
          <Text style={styles.datePickerLabel}>{label}</Text>
        </View>
        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.datePickerInputContainer}
          onPress={() => setOpen(true)}
        >
          <Text style={styles.datePickerInput}>{displayDate}</Text>
          <Image source={Icons.calendarIcon} style={styles.calendarIcon} />
        </TouchableOpacity>
      </View>
      <DatePicker
        modal
        open={open}
        date={date || new Date()}
        mode="date"
        onConfirm={(selectedDate) => {
          setOpen(false);
          setDate(selectedDate); // Save the full Date object in state
          onChange?.(selectedDate); // Pass the full Date object to the parent
        }}
        onCancel={() => setOpen(false)}
      />
    </>
  );
};

export default ApplicationDatePicker;

const styles = StyleSheet.create({
  datePickerContainer: {
    marginBottom: Responsive.height(12),
  },
  datePickerInputContainer: {
    paddingHorizontal: Responsive.width(16),
    paddingVertical: Responsive.height(10),
    backgroundColor: '#F8FAFB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: 8,
    borderColor: '#E7ECF4',
    borderWidth: 1,
  },
  datePickerLabelContainer: {
    marginBottom: Responsive.height(6),
  },
  datePickerLabel: {
    color: '#667085',
    fontFamily: FONTS.PlusJakartaSansRegular400,
    fontSize: 14,
  },
  datePickerInput: {
    color: '#475467',
    fontFamily: FONTS.PlusJakartaSansRegular400,
    fontSize: 14,
  },
  calendarIcon: {
    width: 20,
    height: 20,
  },
});
