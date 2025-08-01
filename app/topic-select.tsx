import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert,Button } from 'react-native';
import { useRouter } from 'expo-router';

const SUGGESTED_TOPICS = [
  '🌍 Geography',
  '📚 Literature', 
  '🔬 Science',
  '🏛️ History',
  '💻 Technology',
  '🎬 Movies',
];

export default function TopicSelectScreen() {
  const [topic, setTopic] = useState('');
  const router = useRouter();

  const handleContinue = () => {
    const trimmedTopic = topic.trim();
    if (trimmedTopic) {
      router.push({ 
        pathname: '/level-select', 
        params: { topic: trimmedTopic } 
      });
    } else {
      Alert.alert('Please enter a topic', 'Choose a topic to continue with your quiz.');
    }
  };

  const selectSuggestedTopic = (suggestedTopic: string) => {
    // Remove emoji and set topic
    const cleanTopic = suggestedTopic.replace(/^[^\w\s]+\s/, '');
    setTopic(cleanTopic);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Topic</Text>
        <Text style={styles.subtitle}>
          Enter any subject you want to master
        </Text>
      </View>

      <View style={styles.inputSection}>
        <TextInput
          placeholder="e.g., React Native, World History, Biology..."
          value={topic}
          onChangeText={setTopic}
          style={styles.input}
          autoCapitalize="words"
          returnKeyType="done"
          onSubmitEditing={handleContinue}
        />
      </View>

      <View style={styles.suggestionsSection}>
        <Text style={styles.suggestionsTitle}>Popular Topics:</Text>
        <View style={styles.suggestionsGrid}>
          {SUGGESTED_TOPICS.map((suggestedTopic, index) => (
            <TouchableOpacity
              key={index}
              style={styles.suggestionChip}
              onPress={() => selectSuggestedTopic(suggestedTopic)}
            >
              <Text style={styles.suggestionText}>{suggestedTopic}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.buttonSection}>
        <TouchableOpacity
          style={[styles.button, !topic.trim() && styles.buttonDisabled]}
          onPress={handleContinue}
          disabled={!topic.trim()}
        >
          <Text style={[styles.buttonText, !topic.trim() && styles.buttonTextDisabled]}>
            Continue
          </Text>

        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B1B3A', 
    padding: 20,
  },
  header: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D0BFFF', 
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#A8A8D0',
    textAlign: 'center',
    lineHeight: 22,
  },
  inputSection: {
    flex: 0.2,
    justifyContent: 'center',
  },
  input: {
    padding: 16,
    borderWidth: 2,
    borderColor: '#9D4EDD',
    borderRadius: 12,
    backgroundColor: '#2E2C4D',
    fontSize: 16,
    color: '#F5F5F5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  suggestionsSection: {
    flex: 0.4,
    marginTop: 20,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#D0BFFF',
    marginBottom: 15,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  suggestionChip: {
    backgroundColor: '#3C1E70', 
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 10,
  },
  suggestionText: {
    fontSize: 14,
    color: '#B084FF', 
    fontWeight: '500',
  },
  buttonSection: {
    flex: 0.1,
    justifyContent: 'flex-end',
  },
  button: {
    backgroundColor: '#9D4EDD',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: '#555570',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  buttonTextDisabled: {
    color: '#999',
  },
});

