import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../App';

type ResultsScreenRouteProp = RouteProp<RootStackParamList, 'Results'>;

const ResultsScreen = () => {
  const route = useRoute<ResultsScreenRouteProp>();

  console.log("--- ResultsScreen: Arrived with these params: ---", JSON.stringify(route.params, null, 2));

  const { isPwned, data, mode } = route.params;

  const getHelp = () => {
    let title = '';
    let message = '';
    if (mode === 'Password') {
      title = 'Password Security Steps';
      message = '1. Immediately change this password on all sites you use it.\n2. Create a unique, strong password for each account.\n3. Use a password manager to keep track of them.\n4. Enable Two-Factor Authentication (2FA) wherever possible.';
    } else {
      title = 'Account Security Steps';
      message = '1. Change the password for any accounts associated with this email/username that were found in breaches.\n2. Be vigilant for phishing emails targeting this address.\n3. Enable Two-Factor Authentication (2FA) on critical accounts like your email.\n4. Review the security settings of your accounts.';
    }
    Alert.alert(title, message);
  };

  const renderPasswordResult = () => (
    <View style={styles.card}>
      <Text style={styles.pwnedCount}>
        Found in {data.count?.toLocaleString() || 0} known breaches.
      </Text>
      <Text style={styles.description}>
        This password is not secure and should not be used.
      </Text>
    </View>
  );

  const renderEmailResult = () => (
    <>
      <Text style={styles.breachInfoText}>Your email has been found in the following breaches:</Text>
      {Array.isArray(data) && data.map((breach: any, index: number) => (
        <View style={styles.card} key={index}>
            <Text style={styles.breachTitle}>
              {Array.isArray(breach.sources) ? breach.sources.join(', ') : breach.sources}
            </Text>
        </View>
      ))}
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={[styles.header, { backgroundColor: isPwned ? '#D32F2F' : '#388E3C' }]}>
          <Text style={styles.headerText}>
            {isPwned ? 'Oh No — Pwned!' : 'Good News!'}
          </Text>
        </View>
        {isPwned && (
          <View style={styles.resultsContainer}>
            {mode === 'Password' ? renderPasswordResult() : renderEmailResult()}
          </View>
        )}
        {!isPwned && (
          <View style={styles.card}>
            <Text style={styles.safeText}>
              Your {mode.toLowerCase()} was not found in any known breaches. Your data appears to be safe!
            </Text>
          </View>
        )}
        {isPwned && (
          <TouchableOpacity style={styles.helpButton} onPress={getHelp}>
            <Text style={styles.helpButtonText}>Get Help</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212' },
    scrollContent: { padding: 15 },
    header: { padding: 20, borderRadius: 10, marginBottom: 20 },
    headerText: { color: '#FFFFFF', fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
    resultsContainer: { marginBottom: 20 },
    card: { backgroundColor: '#1E1E1E', borderRadius: 10, padding: 20, marginBottom: 15 },
    pwnedCount: { color: '#FBC02D', fontSize: 20, fontWeight: 'bold', marginBottom: 8 },
    breachTitle: { color: '#EAEAEA', fontSize: 18, fontWeight: 'bold' },
    description: { color: '#A0A0A0', fontSize: 16, lineHeight: 24 },
    helpButton: { backgroundColor: '#00A9A5', padding: 18, borderRadius: 10, alignItems: 'center' },
    helpButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '600' },
    safeText: { color: '#388E3C', fontSize: 18, textAlign: 'center', fontWeight: 'bold' },
    breachInfoText: { color: '#A0A0A0', fontSize: 16, marginBottom: 10, textAlign: 'center' },
  });
  
  export default ResultsScreen;