import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import * as Crypto from 'expo-crypto';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../App';

const BREACH_DIRECTORY_API_KEY = 'e91ba00221msh377ab482fc2e21bp1bcb7fjsnaa70efd54303';

type CheckScreenRouteProp = RouteProp<RootStackParamList, 'Check'>;

const CheckScreen: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const route = useRoute<CheckScreenRouteProp>();
  const { mode } = route.params;

  const inputRef = useRef<TextInput>(null);
  const textValue = useRef('');

  const handleSearch = async () => {
    const currentInput = textValue.current;

    if (!currentInput) {
      Alert.alert('Input Required', `Please enter a${mode === 'Email' ? 'n email or username' : ' password'}.`);
      return;
    }

    setIsLoading(true);
    try {
      if (mode === 'Email') {
        await checkEmailBreach(currentInput);
      } else {
        await checkPasswordBreach(currentInput);
      }
    } catch (error) {
      console.error("Error in handleSearch:", error);
      Alert.alert('Error', 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const checkEmailBreach = async (email: string) => {
    const url = `https://breachdirectory.p.rapidapi.com/?func=auto&term=${encodeURIComponent(email)}`;
    const options = {
      method: 'GET',
      headers: {
        'X-RapidAPI-Key': BREACH_DIRECTORY_API_KEY,
        'X-RapidAPI-Host': 'breachdirectory.p.rapidapi.com'
      }
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();

      console.log('Breach API Response:', data);

      const isPwned =
        data.found === true ||
        (Array.isArray(data.result) && data.result.length > 0);

      const breachData = Array.isArray(data.result) ? data.result : [];

      navigation.navigate('Results', {
        isPwned,
        data: breachData,
        mode
      });
    } catch (fetchError) {
      console.error("Error during fetch in checkEmailBreach:", fetchError);
      Alert.alert('API Error', 'Could not fetch data from the server.');
    }
  };

  const checkPasswordBreach = async (password: string) => {
    const hash = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA1, password);
    const hashUpperCase = hash.toUpperCase();
    const prefix = hashUpperCase.substring(0, 5);
    const suffix = hashUpperCase.substring(5);
    const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
    const text = await response.text();
    const hashes = text.split('\r\n');
    let pwnCount = 0;
    for (const h of hashes) {
      const [hashSuffix, count] = h.split(':');
      if (hashSuffix === suffix) {
        pwnCount = parseInt(count, 10);
        break;
      }
    }

    navigation.navigate('Results', { isPwned: pwnCount > 0, data: { count: pwnCount }, mode });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <Text style={styles.prompt}>
        Enter the {mode.toLowerCase()} you want to check.
      </Text>
      <Text style={styles.disclaimer}>
        {mode === 'Password'
          ? 'Your password is never sent over the internet.'
          : 'Your privacy is respected. We do not store your data.'}
      </Text>

      <TextInput
        ref={inputRef}
        style={styles.input}
        placeholder={mode === 'Email' ? 'e.g., user@example.com' : 'Enter password'}
        placeholderTextColor="#666"
        onChangeText={(text) => (textValue.current = text)}
        autoCapitalize="none"
        secureTextEntry={mode === 'Password'}
        autoCorrect={false}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSearch}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Search for Breaches</Text>
        )}
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center', backgroundColor: '#121212' },
  prompt: { fontSize: 24, color: '#EAEAEA', textAlign: 'center', marginBottom: 10, fontWeight: '600' },
  disclaimer: { fontSize: 14, color: '#A0A0A0', textAlign: 'center', marginBottom: 30 },
  input: { backgroundColor: '#1E1E1E', color: '#EAEAEA', padding: 15, borderRadius: 8, fontSize: 16, borderWidth: 1, borderColor: '#272727', marginBottom: 20 },
  button: { backgroundColor: '#00A9A5', padding: 18, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
});

export default CheckScreen;