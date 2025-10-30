import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Button,
  StyleSheet
} from 'react-native';
import UserScreen from './src/screens/UserScreen';
import ControllerScreen from './src/screens/ControllerScreen';

const App = () => {
  const [appMode, setAppMode] = useState('launcher'); // 'launcher', 'user', 'controller'

  const renderContent = () => {
    switch (appMode) {
      case 'user':
        return <UserScreen />;
      case 'controller':
        return <ControllerScreen />;
      default:
        return (
          <View style={styles.launcherContainer}>
            <Text style={styles.title}>앱 선택</Text>
            <View style={styles.buttonContainer}>
              <Button
                title="사용자 앱 실행"
                onPress={() => setAppMode('user')}
              />
            </View>
            <View style={styles.buttonContainer}>
              <Button
                title="조종사 앱 실행"
                onPress={() => setAppMode('controller')}
              />
            </View>
          </View>
        );
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {appMode !== 'launcher' && (
        <View style={styles.backButtonContainer}>
          <Button title="< 메뉴로 돌아가기" onPress={() => setAppMode('launcher')} />
        </View>
      )}
      <View style={styles.content}>{renderContent()}</View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  backButtonContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  launcherContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  buttonContainer: {
    marginVertical: 10,
    width: '80%',
  },
});

export default App;
