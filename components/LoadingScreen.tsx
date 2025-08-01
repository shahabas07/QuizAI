import React from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';

interface LoadingScreenProps {
  message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  message = 'Generating questions...',
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <ActivityIndicator size="large" color="#A167FF" />
        <Text style={styles.loadingText}>{message}</Text>
        <Text style={styles.subText}>
          AI is creating personalized questions for you
        </Text>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1A1A2E',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  content: {
    alignItems: 'center',
    maxWidth: 300,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#A167FF', 
    marginTop: 20,
    textAlign: 'center',
  },
  subText: {
    fontSize: 14,
    color: '#CCCCDD', 
    marginTop: 10,
    textAlign: 'center',
    lineHeight: 20,
  },
});
