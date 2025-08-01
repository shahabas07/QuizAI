import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function ScoresScreen() {
  const { topic, level, score, total } = useLocalSearchParams<{
    topic: string;
    level: string;
    score: string;
    total: string;
  }>();
  
  const router = useRouter();
  
  // Convert strings to numbers for calculations
  const scoreNum = parseInt(score || '0');
  const totalNum = parseInt(total || '1');
  const percentage = Math.round((scoreNum / totalNum) * 100);
  
  // Determine result message and emoji
  const getResultInfo = () => {
    if (percentage >= 90) {
      return { emoji: '🏆', message: 'Excellent!', color: '#FFD700' };
    } else if (percentage >= 70) {
      return { emoji: '🎉', message: 'Great Job!', color: '#34c759' };
    } else if (percentage >= 50) {
      return { emoji: '👍', message: 'Good Work!', color: '#007AFF' };
    } else {
      return { emoji: '💪', message: 'Keep Trying!', color: '#ff9500' };
    }
  };
  
  const resultInfo = getResultInfo();

  const handlePlayAgain = () => {
    router.push('/topic-select');
  };

  const handleHome = () => {
    router.push('/');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.emoji, { color: resultInfo.color }]}>
          {resultInfo.emoji}
        </Text>
        <Text style={[styles.message, { color: resultInfo.color }]}>
          {resultInfo.message}
        </Text>
      </View>

      <View style={styles.scoreContainer}>
        <View style={styles.scoreCircle}>
          <Text style={styles.scoreText}>{scoreNum}</Text>
          <Text style={styles.totalText}>out of {totalNum}</Text>
        </View>
        <Text style={styles.percentageText}>{percentage}%</Text>
      </View>

      <View style={styles.detailsContainer}>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Topic:</Text>
          <Text style={styles.detailValue}>{topic}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Level:</Text>
          <Text style={styles.detailValue}>{level}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Correct Answers:</Text>
          <Text style={styles.detailValue}>{scoreNum} out of {totalNum}</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Accuracy:</Text>
          <Text style={styles.detailValue}>{percentage}%</Text>
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={styles.primaryButton} onPress={handlePlayAgain}>
          <Text style={styles.primaryButtonText}>Play Again</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.secondaryButton} onPress={handleHome}>
          <Text style={styles.secondaryButtonText}>Home</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          {percentage >= 70 
            ? "Awesome! Ready for a harder challenge?" 
            : "Practice makes perfect! Try again to improve your score."
          }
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
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 60,
    marginBottom: 10,
    color: '#B084FF', 
  },
  message: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#D0BFFF',
  },
  scoreContainer: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scoreCircle: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#2E2C4D',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#9D4EDD',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
    borderWidth: 4,
    borderColor: '#9D4EDD',
  },
  scoreText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#C08EFF',
  },
  totalText: {
    fontSize: 18,
    color: '#A8A8D0',
    marginTop: -5,
  },
  percentageText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#B084FF',
    marginTop: 15,
  },
  detailsContainer: {
    flex: 0.25,
    backgroundColor: '#2E2C4D',
    borderRadius: 16,
    padding: 20,
    marginVertical: 20,
    shadowColor: '#9D4EDD',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#44446B',
  },
  detailLabel: {
    fontSize: 16,
    color: '#A8A8D0',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 16,
    color: '#D0BFFF',
    fontWeight: '600',
  },
  buttonsContainer: {
    flex: 0.15,
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#9D4EDD',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#9D4EDD',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  secondaryButton: {
    backgroundColor: '#2E2C4D',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#9D4EDD',
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#9D4EDD',
  },
  footer: {
    marginTop: 25,
    flex: 0.05,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: '#A8A8D0',
    textAlign: 'center',
    lineHeight: 20,
  },
});
