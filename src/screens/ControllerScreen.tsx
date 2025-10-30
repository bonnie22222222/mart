import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
// import database from '@react-native-firebase/database'; // Firebase 설정 후 주석 해제

const ControllerScreen = () => {
  const [toastMessage, setToastMessage] = useState('');

  const sendDirection = (direction) => {
    const directionText = {
      up: '위쪽',
      down: '아래쪽',
      left: '왼쪽',
      right: '오른쪽',
      none: '정지',
    };

    console.log(`Sending direction: ${direction}`);
    // Firebase Realtime Database의 '/navigation' 경로에 데이터를 씁니다.
    // database()
    //   .ref('/navigation')
    //   .set({
    //     direction: direction,
    //   })
    //   .then(() => console.log('Data set.'));

    // Show toast message
    setToastMessage(`'${directionText[direction]}' 신호 전송`);
    setTimeout(() => {
      setToastMessage('');
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>조종사 화면</Text>
      <View style={styles.controlGrid}>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => sendDirection('up')}>
            <Text style={styles.buttonText}>↑</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => sendDirection('left')}>
            <Text style={styles.buttonText}>←</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => sendDirection('none')}>
            <Text style={styles.buttonText}>X</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => sendDirection('right')}>
            <Text style={styles.buttonText}>→</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => sendDirection('down')}>
            <Text style={styles.buttonText}>↓</Text>
          </TouchableOpacity>
        </View>
      </View>

      {toastMessage ? (
        <View style={styles.toastContainer}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
  },
  controlGrid: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  controlButton: {
    width: 80,
    height: 80,
    backgroundColor: '#007BFF',
    justifyContent: 'center',
    alignItems: 'center',
    margin: 15,
    borderRadius: 40,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  buttonText: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },
  toastContainer: {
    position: 'absolute',
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 25,
    padding: 15,
    alignItems: 'center',
  },
  toastText: {
    color: 'white',
    fontSize: 16,
  },
});

export default ControllerScreen;
