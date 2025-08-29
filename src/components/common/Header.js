import React from 'react';
import {Image, StyleSheet, Text, View} from 'react-native';
import Icons from '../../constants/Icons';
import {Responsive} from '../../assets/theme/Layout';
import {FONTS} from '../../assets/theme/Theme';

const Header = ({title, back}) => {
  return (
    <>
      <View style={styles.headerFlex}>
        <View style={styles.headerInnerFlex}>
            {back &&<Image source={Icons.arrowLeft} style={styles.arrowLeft} />}
            <Text style={styles.titleStyle}>{title}</Text>
        </View>
        <Image source={Icons.hanburgerIcon} style={styles.hanburgerIcon}/>
      </View>
    </>
  );
};

export default Header;

const styles = StyleSheet.create({
  arrowLeft: {
    width: 24,
    height: 24,
    marginRight: Responsive.width(8),
  },
  headerFlex: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent:'space-between',
    paddingVertical:Responsive.height(13),
    marginBottom:Responsive.height(16),
    backgroundColor:'#fff',
    paddingHorizontal:Responsive.width(16)
  },
  headerInnerFlex:{
    flexDirection: 'row',
    alignItems: 'center',

  },
  titleStyle: {
    color: '#1F1F1F',
    textTransform: 'capitalize',
    fontFamily: FONTS.PlusJakartaSansMedium500,
    fontSize: 16,
  },
  hanburgerIcon:{
    width:24,
    height:24
  }
});
