import {Platform} from 'react-native';

export const COLORS = {
  white: '#FFFFFF',
goldColor:'#7a7631',
};

export const FONTS = {
  PlusJakartaSansRegular400: Platform.select({
    android: 'PlusJakartaSans-Regular',
    ios: 'PlusJakartaSans-Regular',
  }),
  PlusJakartaSansMedium500: Platform.select({
    android: 'PlusJakartaSans-Medium',
    ios: 'PlusJakartaSans-Medium',
  }),
  PlusJakartaSansSemiBold600: Platform.select({
    android: 'PlusJakartaSans-SemiBold',
    ios: 'PlusJakartaSans-SemiBold',
  }),
  PlusJakartaSansBold700: Platform.select({
    android: 'PlusJakartaSans-Bold',
    ios: 'PlusJakartaSans-Bold',
  }),
  PlusJakartaSansExtraBold800: Platform.select({
    android: 'PlusJakartaSans-ExtraBold',
    ios: 'PlusJakartaSans-ExtraBold',
  }),

  InterRegular400: Platform.select({
    android: 'Inter-Regular',
    ios: 'Inter-Regular',
  }),
  InterMedium500: Platform.select({
    android: 'Inter-Medium',
    ios: 'Inter-Medium',
  }),
  InterSemiBold600: Platform.select({
    android: 'Inter-SemiBold',
    ios: 'Inter-SemiBold',
  }),
  InterBold700: Platform.select({
    android: 'Inter-Bold',
    ios: 'Inter-Bold',
  }),
  InterExtraBold800: Platform.select({
    android: 'Inter-ExtraBold',
    ios: 'Inter-ExtraBold',
  }),
};

const appTheme = {COLORS, FONTS};

export default appTheme;
