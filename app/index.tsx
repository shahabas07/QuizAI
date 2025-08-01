import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../lib/supabase';

export default function HomePage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [otp, setOtp] = useState('');
  const [devLoggedIn, setDevLoggedIn] = useState(false);


  useEffect(() => {
  const checkSession = async () => {
    if (devLoggedIn) {
      router.replace('/topic-select');
      return;
    }

    const { data } = await supabase.auth.getSession();
    if (data.session) {
      router.replace('/topic-select');
    } else {
      setLoading(false);
    }
  };
  checkSession();
}, [devLoggedIn]);


const devLogin = () => {
  Alert.alert('Dev Login', 'Proceeding as dummy user');
  setDevLoggedIn(true);
};


  // Check existing session
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        router.replace('/topic-select');
      } else {
        setLoading(false);
      }
    };
    checkSession();
  }, []);

  // Handle Login
  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Error', 'Fill all fields');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) Alert.alert('Login failed', error.message);
    else router.replace('/topic-select');
  };

  // Handle Signup
  const handleSignup = async () => {
    if (!email || !password || !confirm) return Alert.alert('Error', 'Fill all fields');
    if (password !== confirm) return Alert.alert('Error', 'Passwords do not match');
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) Alert.alert('Signup failed', error.message);
    else Alert.alert('Check email for verification');
  };


  if (loading) {
    return (
      <View style={[styles.container]}>
        <ActivityIndicator size="large" color="#A167FF" />
      </View>
    );
  }

  return (
  <View style={styles.container}>
    {/* Header */}
    <View style={styles.header}>
      <Text style={styles.emoji}>🧠</Text>
      <Text style={styles.title}>QuizAI</Text>
      <Text style={styles.subtitle}>AI-Powered Quiz Platform</Text>
    </View>

    {/* Body: Tabs + Form */}
    <View style={styles.body}>
      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, mode === 'login' && styles.activeTab]}
          onPress={() => setMode('login')}
        >
          <Text style={styles.tabText}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, mode === 'signup' && styles.activeTab]}
          onPress={() => setMode('signup')}
        >
          <Text style={styles.tabText}>Signup</Text>
        </TouchableOpacity>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        {mode === 'signup' && (
          <View style={styles.signupExtra}>
            <TextInput
              placeholder="Confirm Password"
              secureTextEntry
              value={confirm}
              onChangeText={setConfirm}
              style={styles.input}
            />
            <TextInput
              placeholder="OTP (if required)"
              value={otp}
              onChangeText={setOtp}
              style={styles.input}
            />
          </View>
        )}
      </View>
    </View>

    <View style={styles.bottomSection}>
  <TouchableOpacity
    style={styles.primaryButton}
    onPress={mode === 'login' ? handleLogin : handleSignup}
  >
    <Text style={styles.primaryButtonText}>Start Quiz</Text>
  </TouchableOpacity>

{__DEV__ && (
  <TouchableOpacity
    style={styles.devButton}
    onPress={devLogin}
  >
    <Text style={styles.devButtonText}>Dev Login (Offline)</Text>
  </TouchableOpacity>
)}


  <Text style={styles.footerText}>Test your knowledge on any topic</Text>
</View>
    
    
  </View>
  
);

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    paddingTop: 60,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
  },
  devButton: {
  marginTop: 8,
  paddingVertical: 10,
  paddingHorizontal: 20,
  backgroundColor: '#2D2D3A',
  borderRadius: 8,
  borderWidth: 1,
  borderColor: '#A167FF',
},
devButtonText: {
  color: '#A167FF',
  fontSize: 16,
  fontWeight: '500',
},



  header: {
    alignItems: 'center',
    marginBottom: 10,
  },
  emoji: {
    fontSize: 64,
    marginBottom: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#A167FF',
  },
  subtitle: {
    fontSize: 16,
    color: '#CCCCDD',
    textAlign: 'center',
    marginTop: 4,
  },

  body: {
    paddingVertical: 10,
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderBottomWidth: 2,
    borderColor: 'transparent',
  },
  activeTab: {
    borderColor: '#A167FF',
  },
  tabText: {
    fontSize: 16,
    color: '#A167FF',
    fontWeight: '600',
  },
  form: {
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 8,
    marginBottom: 10,
    fontSize: 16,
  },
  signupExtra: {
    marginTop: 4,
  },

  bottomSection: {
    paddingVertical: 20,
    alignItems: 'center',
    marginBottom: 200,
  },
  primaryButton: {
    backgroundColor: '#6C00FF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignItems: 'center',
    width: '100%',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 4,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  footerText: {
    fontSize: 14,
    color: '#8888AA',
    textAlign: 'center',
  },
});
