import { Platform, StyleSheet } from "react-native";
import { Responsive } from "./Layout";
import { COLORS, FONTS } from "./Theme";

export const commonStyles = StyleSheet.create({
  appShadow: {
    shadowColor: "#3333337a",
    shadowOpacity: 0.3,
    shadowRadius: 7,
    shadowOffset: {
      height: Platform.select({
        ios: 2,
        android: 0,
      }),
      width: Platform.select({
        ios: 2,
        android: 2,
      }),
    },
    elevation: 6,
  },

  nineWhite600: {
    fontSize: Responsive.font(9),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },

  tenWhite400: {
    fontSize: Responsive.font(10),
    fontFamily: FONTS.PlusJakartaSansRegular400,
    color: COLORS.HeadingColor,
  },
  tenWhite500: {
    fontSize: Responsive.font(10),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },
  tenWhite600: {
    fontSize: Responsive.font(10),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  tenWhite700: {
    fontSize: Responsive.font(10),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },

  twelveWhite400: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.PlusJakartaSansRegular400,
    color: COLORS.HeadingColor,
  },
  twelveWhite500: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },
  twelveWhite600: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  twelveWhite700: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },

  fourteenWhite400: {
    fontSize: Responsive.font(14),
    fontFamily: FONTS.PlusJakartaSansRegular400,
    color: COLORS.HeadingColor,
  },
  fourteenWhite500: {
    fontSize: Responsive.font(14),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },
  fourteenWhite600: {
    fontSize: Responsive.font(14),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  fourteenWhite700: {
    fontSize: Responsive.font(14),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },

  sixteenWhite400: {
    fontSize: Responsive.font(16),
    fontFamily: FONTS.PlusJakartaSansRegular400,
    color: COLORS.HeadingColor,
  },
  sixteenWhite500: {
    fontSize: Responsive.font(16),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },
  sixteenWhite600: {
    fontSize: Responsive.font(16),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  sixteenWhite700: {
    fontSize: Responsive.font(16),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },
  sixteenWhite800: {
    fontSize: Responsive.font(16),
    fontFamily: FONTS.PlusJakartaSansExtraBold800,
    color: COLORS.HeadingColor,
  },

  eighteenWhite500: {
    fontSize: Responsive.font(18),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },
  eighteenWhite600: {
    fontSize: Responsive.font(18),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  eighteenWhite700: {
    fontSize: Responsive.font(18),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },

  twentyWhite400: {
    fontSize: Responsive.font(20),
    fontFamily: FONTS.PlusJakartaSansRegular400,
    color: COLORS.HeadingColor,
  },
  twentyWhite500: {
    fontSize: Responsive.font(20),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },
  twentyWhite600: {
    fontSize: Responsive.font(20),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.white,
  },
  twentyHeading600: {
    fontSize: Responsive.font(20),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  twentyWhite700: {
    fontSize: Responsive.font(20),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.white,
  },
  fourteenGray500:{
    fontSize: Responsive.font(14),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.black,
  },
  twentyWhite800: {
    fontSize: Responsive.font(20),
    fontFamily: FONTS.PlusJakartaSansExtraBold800,
    color: COLORS.white,
  },

  twentyTwoWhite700: {
    fontSize: Responsive.font(22),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },

  twentyFourWhite600: {
    fontSize: Responsive.font(24),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.HeadingColor,
  },
  twentyFourWhite700: {
    fontSize: Responsive.font(24),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.white,
  },
  twentyFourWhite500: {
    fontSize: Responsive.font(24),
    fontFamily: FONTS.PlusJakartaSansMedium500,
    color: COLORS.HeadingColor,
  },

  twentyEightWhite700: {
    fontSize: Responsive.font(28),
    fontFamily: FONTS.PlusJakartaSansBold700,
    color: COLORS.HeadingColor,
  },
  twelveWhite400Inter: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.InterRegular400,
    color: COLORS.HeadingColor,
  },
  twelveWhite500Inter: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.InterMedium500,
    color: COLORS.HeadingColor,
  },
  twelveWhite600Inter: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.InterSemiBold600,
    color: COLORS.HeadingColor,
  },
  twelveWhite700Inter: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.InterBold700,
    color: COLORS.HeadingColor,
  },



  // Common style CSS
  headerContainer: {
    height: Responsive.height(100),
    backgroundColor: "red",
  },
  inputLevel: {
    color: COLORS.inputHeadingColor,
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    fontSize: Responsive.font(14),
    marginBottom: Responsive.height(6),
  },
  searchContainer: {
    backgroundColor:'#fff', paddingVertical: Responsive.height(10), paddingHorizontal: Responsive.width(20)
  },
  searchIconBx: {
    width: Responsive.width(24),
    height: Responsive.width(24),
    position: "absolute",
    left: 15,
    top: Responsive.height(13),
    zIndex: 1,
  },
  rbSheetSearch: {
    borderWidth: 1,
    borderColor: "rgba(242, 242, 244, 1)",
    backgroundColor: "#F2F2F4",
    borderRadius: 12,
    paddingLeft: Responsive.width(47),
    paddingRight: Responsive.width(40),
    height: Responsive.height(50),
    color:COLORS.headingText,
  },
  searchIcon: {
    width: Responsive.width(24),
    height: Responsive.width(24),
    resizeMode: "contain",
    tintColor: '#84859A'
  },
  darkCloseIconBx: {
    width: Responsive.width(20),
    height: Responsive.height(20),
    position: "absolute",
    top: Responsive.height(16),
    right: 15,
  },
  darkCloseIcon: {
    width: "100%",
    height: "100%",
    resizeMode: "contain",
  },
  checkboxType: {
    borderWidth: 1,
    borderColor: '#EBEDF3',
    borderRadius: 60,
    marginRight: 10,
    backgroundColor: '#F9F9F9',
    paddingHorizontal: Responsive.width(12),
    marginRight: Responsive.width(8),
    height:Responsive.height(28),
    alignItems: 'center',
    justifyContent: 'center',
    lineHeight:13,
    alignSelf:'flex-start',
  },
  checkedType: {
    backgroundColor: COLORS.blueBackground,
    borderColor: '#95C0FF',
  },
  checkboxTypeText: {
    color: COLORS.blueButton,
  },
  bgWhite:{
backgroundColor:'#fff'
  },
  BackendErrorMessageBox: {
    backgroundColor: '#F8D7DA',
    borderRadius: 10,
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: Responsive.height(8),
    paddingHorizontal: Responsive.width(15),
    paddingVertical: Responsive.height(15),
    justifyContent: 'space-between',
    marginBottom: Responsive.height(15),
  },
  BackendcrossErrorImage: {
    width: Responsive.width(24),
    height: Responsive.height(24),
    resizeMode: 'contain',
    tintColor: COLORS.inputHeadingColor
  },
});
