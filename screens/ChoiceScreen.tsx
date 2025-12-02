import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

type ChoiceScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Choice'>;

type Props = {
  navigation: ChoiceScreenNavigationProp;
};

const ChoiceScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>What do you want to check?</Text>
        <Text style={styles.subtitle}>Select an option below to proceed.</Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.launchButton}
          onPress={() => navigation.navigate('Check', { mode: 'Email' })}
        >
          <Text style={styles.buttonText}>Check Email / Username</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.launchButton, styles.passwordButton]}
          onPress={() => navigation.navigate('Check', { mode: 'Password' })}
        >
          <Text style={styles.buttonText}>Check Password</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#EAEAEA',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#A0A0A0',
    marginTop: 15,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    padding: 30,
  },
  launchButton: {
    backgroundColor: '#00A9A5',
    padding: 18,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 15,
  },
  passwordButton: {
    backgroundColor: '#4B4B4B',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
});

export default ChoiceScreen;