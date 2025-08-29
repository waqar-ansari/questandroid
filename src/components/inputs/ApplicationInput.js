import React, {useState} from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  Text,
  Platform,
  TouchableOpacity,
  Image,
} from 'react-native';
import {Responsive} from '../../assets/theme/Layout';
import {COLORS, FONTS} from '../../assets/theme/Theme';
import {commonStyles} from '../../assets/theme/Styles';
import Icons from '../../constants/Icons';

const CommonInput = ({
  label,
  name,
  val,
  icon,
  autoCapitalize,
  onchange,
  keyboardType,
  placeholderText,
  maxLength,
  addressinputStyle,
  type,
  wordCounter,
  Counter,
  inputStyle,
  labelTextStyle,
  optionalInputField,
  editable,
  onBlur,
  onError,
  useref,
  multiline,
  heightInput,
  errors,
  flexViewStyle,
  compulsary,
  textAlignVertical='auto'
}) => {
  const [focused, setFocused] = useState(false);
  const customOnBlur = e => {
    setFocused(false);
    onBlur ? onBlur(e) : null;
  };
  const customOnFocus = () => {
    setFocused(true);
  };
  return (
    <View style={{...styles.inputStyle, ...inputStyle}}>
      <View style={styles.labelTextRow}>
        {label ? (
          <Text style={{...styles.labelTextStyle, ...labelTextStyle}}>
            {label} {compulsary&&<Text style={styles.redStar}>*</Text>}
            {optionalInputField && (
              <Text
                optionalInputField
                style={[commonStyles.tenWhite600, styles.optionalInputField]}>
                {' '}
                (Optional)
              </Text>
            )}
          </Text>
        ) : null}

        {wordCounter && <Text>{Counter}/100</Text>}
      </View>
      <View style={[styles.flexView, flexViewStyle]}>
        <TextInput
          ref={useref ? useref : null}
          style={[
            {
              ...styles.commonInputStyle,
              borderWidth: 1,
              color: '#3F4254',
              borderColor: !editable
              ? '#E7ECF4'
              : errors
              ? '#F6CCD0'
              : focused
              ? '#3B82F6'
              : '#D0D5DD',
                backgroundColor: editable
                ? (type === undefined
                    ? focused
                      ? '#ffffff'
                      : '#fff'
                    : '#ffffff')
                : '#F8FAFB',
              textAlignVertical:textAlignVertical,
              paddingLeft: Responsive.width(15),
              height: heightInput ? heightInput : Responsive.height(44),
              borderRadius: Responsive.height(6),
              ...addressinputStyle,
            },
          ]}
          onBlur={e => customOnBlur(e)}
          onFocus={customOnFocus}
          value={val}
          onChangeText={text => (onchange ? onchange(text) : null)}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          autoCorrect={false}
          autoCompleteType="off"
          placeholder={placeholderText}
          maxLength={maxLength}
          editable={editable}
          placeholderTextColor={'#475467'}
          returnKeyType={keyboardType == 'numeric' ? 'done' : undefined}
          multiline={multiline}
        />
        <View style={styles.inputIcon}>
          <Image
            source={icon}
            style={{
              width: Responsive.width(22),
              height: Responsive.height(22),
              tintColor: '#6A707C',
              zIndex: 9,
            }}
          />
        </View>
      </View>
      {onError ? (
        <Text
          style={[
            commonStyles.twelveWhite500,
            {
              color: '#DC3546',
            },
          ]}>
          {onError}
        </Text>
      ) : null}
    </View>
  );
};
const styles = StyleSheet.create({
  inputIcon: {
    position: 'absolute',
    right: Responsive.width(15),
  },

  inlineStyle: {
    paddingVertical: Responsive.height(8),
    fontSize: Responsive.font(16),
    color: COLORS.blackOpacity80,
    flex: 1,
  },
  labelTextStyle: {
    paddingBottom: Responsive.height(6),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    fontSize: Responsive.font(14),
    color: '#475467',
  },
  flexView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Responsive.height(20),
  },
  commonInputStyle: {
    width: '100%',
    borderRadius: 8,
    paddingHorizontal: Responsive.width(13),
    color: COLORS.placeHolderColor,
    fontFamily: FONTS.PlusJakartaSansRegular400,
    fontSize: Responsive.font(14),
  },
  optionalInputField: {
    color: '#84859A',
  },
  labelTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  redStar:{
    color:'#D20000',
  }
});

export default CommonInput;
