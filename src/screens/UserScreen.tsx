import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
// import database from '@react-native-firebase/database'; // Firebase 설정 후 주석 해제

const UserScreen = () => {
  const [arrowDirection, setArrowDirection] = useState('none');

  useEffect(() => {
    // Firebase Realtime Database에서 'direction' 값의 변화를 실시간으로 감지합니다.
    // const onValueChange = database()
    //   .ref('/navigation')
    //   .on('value', snapshot => {
    //     const newDirection = snapshot.val()?.direction || 'none';
    //     console.log('New direction from Firebase:', newDirection);
    //     setArrowDirection(newDirection);
    //   });

    // // 컴포넌트가 언마운트될 때 리스너를 정리합니다.
    // return () => database().ref('/navigation').off('value', onValueChange);

    // --- 시뮬레이션용 코드 (Firebase 설정 전 테스트용) ---
    const directions = ['up', 'left', 'right', 'down', 'none'];
    let i = 0;
    const interval = setInterval(() => {
        setArrowDirection(directions[i]);
        i = (i + 1) % directions.length;
    }, 2000);
    return () => clearInterval(interval);
    // --- 시뮬레이션용 코드 끝 ---

  }, []);

  const getArrowSymbol = () => {
    switch (arrowDirection) {
      case 'up':
        return '↑';
      case 'down':
        return '↓';
      case 'left':
        return '←';
      case 'right':
        return '→';
      default:
        return '';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.cameraView}>
        <Text style={styles.arrowSymbol}>{getArrowSymbol()}</Text>
        <Text style={styles.characterEmoji}>🤖</Text>
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoText}>현재 수신된 방향: {arrowDirection}</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#333',
  },
  cameraView: {
    flex: 1,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  arrowSymbol: {
    fontSize: 250,
    color: 'white',
    fontWeight: 'bold',
  },
  characterEmoji: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    fontSize: 80,
  },
  infoBox: {
    padding: 15,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  infoText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 16,
  },
});

export default UserScreen;
