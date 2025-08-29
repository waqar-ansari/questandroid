import React from "react";
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { Responsive } from "../../assets/theme/Layout";
import { COLORS, FONTS } from "../../assets/theme/Theme";
// import RNReactNativeHapticFeedback from "react-native-haptic-feedback";

// 55 Width button
// export default function Button55W({
//   onPress,
//   buttonStyle,
//   textStyle,
//   disabled,
//   content }) {
//   function pressed() {
//     onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       disabled={disabled}
//       style={[
//         { ...styles.largeButton, ...buttonStyle },
//         disabled && styles.disabledButton,
//       ]}
//     >
//       <Text style={[{ ...styles.largeButtonText, ...textStyle }]}>
//         {content}
//       </Text>
//     </TouchableOpacity>
//   );
// }
// export function DisableButton55W({ onPress, content, buttonStyle }) {
//   function pressed() {
//     onPress
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       disabled
//       onPress={pressed}
//       style={{ ...styles.largeButtonD, ...buttonStyle }}
//     >
//       <Text style={styles.largeButtonText}>{content}</Text>
//     </TouchableOpacity>
//   );
// }
// 50 Width button
// export function Button50W({
//   onPress,
//   content
// }) {
//   function pressed() {
//     onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={styles.mediumButton}
//     >
//       <Text style={styles.mediumButtonText}>{content}</Text>
//     </TouchableOpacity>
//   );
// }

// 45 Width button
// export function Button45W({
//   onPress,
//   content
// }) {
//   function pressed() {
//     onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={styles.smallButton}
//     >
//       <Text style={styles.smallButtonText}>{content}</Text>
//     </TouchableOpacity>
//   );
// }
// export function DisableButton45W({ onPress, content }) {
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={onPress}
//       disabled
//       style={[styles.smallButton, { backgroundColor: "#C5DCFE" }]}
//     >
//       <Text style={styles.smallButtonText}>{content}</Text>
//     </TouchableOpacity>
//   );
// }
//40 width button
export function Button40W({
  onPress,
  content,
  icon,
  ButtonStyle,
  TextStyle,
}) {
  function pressed() {
    onPress()
    const options = {
      enableVibrateFallback: true,
      ignoreAndroidSystemSettings: false,
    };
    // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
  }
  return (
    <TouchableOpacity
      activeOpacity={0.6}
      onPress={pressed}
      style={[styles.small40Button, { ...ButtonStyle }]}
    >
      <View style={[{ flex: 1, flexDirection: "row", alignItems: "center", justifyContent:'center' }]}>
        {icon ? (
          <View style={styles.iconAndTextBox}>
            <Image
              source={icon}
              style={{
                width: "100%",
                height: "100%",
                resizeMode: "contain",
                tintColor: "#fff",
              }}
            />
          </View>
        ) : null}
        <Text style={{ ...styles.small40ButtonText, ...TextStyle }}>
          {content}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
//30 width button
// export function Button30W({
//   onPress,
//   content,
//   buttonStyle
// }) {
//   function pressed() {
//     onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={{ ...styles.small30Button, ...buttonStyle }}
//     >
//       <Text style={[styles.small30ButtonText]}>{content}</Text>
//     </TouchableOpacity>
//   );
// }
//30 width black button
// export function BlackButton30W({
//   onPress,
//   content,
//   contentColor,
//   BlackButton30WStyle,
// }) {
//   function pressed() {
//     onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={[styles.black30Button, { ...BlackButton30WStyle }]}
//     >
//       <Text
//         style={[
//           styles.black30ButtonText,
//           {
//             color:
//               contentColor === "transparent" ? "transparent" : contentColor,
//           },
//         ]}
//       >
//         {content}
//       </Text>
//     </TouchableOpacity>
//   );
// }
// 55 Outline button
// export function OutlineButton55W(props) {
//   function pressed() {
//     props.onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={styles.outlineButton55}
//     >
//       <Text style={styles.outlineButtonText55}>{props.content}</Text>
//     </TouchableOpacity>
//   );
// }

// 45 Outline button
// export function OutlineButton45W(props) {
//   function pressed() {
//     props.onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={styles.outlineButton45}
//     >
//       <Text style={styles.outlineButtonText45}>{props.content}</Text>
//     </TouchableOpacity>
//   );
// }
//  40 Outline button
// export function OutlineButton40W(props) {
//   function pressed() {
//     props.onPress()
//     const options = {
//       enableVibrateFallback: true,
//       ignoreAndroidSystemSettings: false,
//     };
//     // RNReactNativeHapticFeedback.trigger("impactHeavy", options);
//   }
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={pressed}
//       style={styles.outlineButton40}
//     >
//       <View style={{ flex: 1, flexDirection: "row", alignItems: "center" }}>
//         {props.icon ? (
//           <View
//             style={{
//               width: Responsive.width(20),
//               height: Responsive.height(20),
//               marginRight: Responsive.width(4),
//             }}
//           >
//             <Image
//               source={props.icon}
//               style={{
//                 width: "100%",
//                 height: "100%",
//                 resizeMode: "contain",
//                 tintColor: "#2E82FC",
//               }}
//             />
//           </View>
//         ) : null}
//         <Text style={styles.outlineButtonText40}>{props.content}</Text>
//       </View>
//     </TouchableOpacity>
//   );
// }
// 30 Outline button
// export function OutlineButton30W({ onPress, content, buttonStyle,disabled }) {
//   return (
//     <TouchableOpacity
//       activeOpacity={0.6}
//       onPress={onPress}
//       disabled={disabled}
//       style={{ ...styles.outlineButton30, ...buttonStyle }}
//     >
//       <Text style={styles.outlineButtonText30}>{content}</Text>
//     </TouchableOpacity>
//   );
// }

const styles = StyleSheet.create({
  largeButton: {
    height: Responsive.height(55),
    width: "100%",
    backgroundColor: "#3D8BFD",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  largeButtonD: {
    height: Responsive.height(55),
    width: "100%",
    backgroundColor: "#C5DCFE",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  largeButtonText: {
    fontSize: Responsive.font(18),
    fontWeight: "600",
    color: COLORS.white,
    paddingBottom: Platform.select({
      ios: Responsive.height(0),
      android: Responsive.height(2),
    }),
    fontFamily: FONTS.GilroySemiBold600,
  },
  smallButton: {
    height: Responsive.height(45),
    width: "100%",
    backgroundColor: "#3D8BFD",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  smallButtonText: {
    fontSize: Responsive.font(16),
    fontFamily: FONTS.GilroyBold700,
    color: COLORS.white,
    paddingBottom: Platform.select({
      ios: Responsive.height(0),
      android: Responsive.height(2),
    }),
    fontFamily: FONTS.GilroySemiBold600,
  },
  small40Button: {
    height: Responsive.height(40),
    width: "100%",
    backgroundColor: COLORS.goldColor,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  small30Button: {
    height: Responsive.height(30),
    width: "100%",
    backgroundColor: "#3D8BFD",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  small30ButtonText: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.GilroySemiBold600,
    color: COLORS.white,
    paddingBottom: Platform.select({
      ios: Responsive.height(0),
      android: Responsive.height(2),
    }),
    fontFamily: FONTS.GilroySemiBold600,
  },
  black30Button: {
    height: Responsive.height(30),
    width: "100%",
    backgroundColor: "#121212",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  small40ButtonText: {
    fontSize: Responsive.font(14),
    fontFamily: FONTS.PlusJakartaSansSemiBold600,
    color: COLORS.white,
    lineHeight:16
  },

  black30ButtonText: {
    fontSize: Responsive.font(12),
    fontFamily: FONTS.GilroyBold700,
    color: COLORS.white,
    paddingBottom: Platform.select({
      ios: Responsive.height(0),
      android: Responsive.height(2),
    }),
    fontFamily: FONTS.GilroyBold700,
  },

  outlineButton55: {
    height: Responsive.height(55),
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.goldColor,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white,
    color: COLORS.goldColor,
  },
  outlineButtonText55: {
    fontSize: Responsive.font(18),
    fontWeight: "600",
    color: COLORS.goldColor,
    fontFamily: FONTS.GilroySemiBold600,
  },
  outlineButton45: {
    height: Responsive.height(45),
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.goldColor,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white,
    color: COLORS.goldColor,
  },
  outlineButtonText45: {
    fontSize: Responsive.font(16),
    fontWeight: "600",
    color: COLORS.goldColor,
    fontFamily: FONTS.GilroySemiBold600,
  },
  outlineButton40: {
    height: Responsive.height(40),
    width: "100%",
    borderWidth: 1,
    borderColor: COLORS.goldColor,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white,
    color: COLORS.goldColor,
  },
  outlineButtonText40: {
    fontSize: Responsive.font(14),
    fontWeight: "600",
    color: COLORS.goldColor,
    fontFamily: FONTS.GilroySemiBold600,
  },
  outlineButton30: {
    height: Responsive.height(30),
    width: Responsive.width(60),
    borderWidth: 1,
    borderColor: COLORS.goldColor,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.white,
    color: COLORS.goldColor,
  },
  outlineButtonText30: {
    fontSize: Responsive.font(12),
    fontWeight: "600",
    color: COLORS.goldColor,
    fontFamily: FONTS.GilroySemiBold600,
  },
  iconAndTextBox: {
    width: Responsive.width(18),
    height: Responsive.height(18),
    resizeMode: 'contain',
    marginRight: Responsive.width(4),
   
  },
  disabledButton: {
    opacity: 0.5,
    backgroundColor: "#C5DCFE",
  },
});
