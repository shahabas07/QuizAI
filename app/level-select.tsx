import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

const DIFFICULTY_LEVELS = [
  {
    level: 'beginner',
    title: '🏁 Beginner',
    description: 'Basic concepts and introductory questions',
  },
  {
    level: 'intermediate', 
    title: '💹 Intermediate',
    description: 'Moderate difficulty with some complexity',
  },
  {
    level: 'advanced',
    title: '🧠 Advanced',
    description: 'Challenging questions for experts',
  },
];

export default function LevelSelectScreen() {
  const { topic } = useLocalSearchParams<{ topic: string }>();
  const router = useRouter();

  const handleLevelSelect = (level: string) => {
    router.push({
      pathname: '/quiz',
      params: { topic, level }
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Difficulty</Text>
        <Text style={styles.subtitle}>
          Topic: <Text style={styles.topicText}>{topic}</Text>
        </Text>
      </View>

      <View style={styles.levelsContainer}>
        {DIFFICULTY_LEVELS.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.levelCard}
            onPress={() => handleLevelSelect(item.level)}
          >
            <Text style={styles.levelTitle}>{item.title}</Text>
            <Text style={styles.levelDescription}>{item.description}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Select the difficulty that matches your knowledge level
        </Text>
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
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#A8A8D0', 
    textAlign: 'center',
  },
  topicText: {
    fontWeight: '600',
    color: '#A167FF', 
  },
  levelsContainer: {
    flex: 0.6,
    justifyContent: 'center',
    gap: 20,
  },
  levelCard: {
    backgroundColor: '#2D0B64', 
    padding: 24,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    borderLeftWidth: 4,
    borderLeftColor: '#9D4EDD', 
  },
  levelTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F5F5F5', 
    marginBottom: 8,
  },
  levelDescription: {
    fontSize: 14,
    color: '#CCCCDD',
    lineHeight: 20,
  },
  footer: {
    flex: 0.1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#8888AA',
    textAlign: 'center',
  },
});
