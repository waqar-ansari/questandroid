import React, { useState, useImperativeHandle, forwardRef } from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';

const ApplicationLoader = forwardRef((props, ref) => {
  const [show, setShow] = useState(false);

  useImperativeHandle(ref, () => ({
    show() {
      setShow(true);
    },
    hide() {
      setShow(false);
    },
  }));

  return show ? (
    <View style={styles.container}>
      <LottieView
        source={require('../../assets/lotties/loader.json')}
        autoPlay
        loop
        style={styles.loading}
      />
    </View>
  ) : null;
});

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9998,
    backgroundColor: 'rgba(241,242,247,0.8)',
  },
  loading: {
    zIndex: 9999,
    width: 125,
    height: 125,
  },
});

export default ApplicationLoader;
