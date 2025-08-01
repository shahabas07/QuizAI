import { Stack } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { View, StyleSheet } from 'react-native';

export default function RootLayout() {
  const gradient = (
    <LinearGradient
      colors={['#6C00FF', '#2D0B64']} 
      style={StyleSheet.absoluteFill}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    />
  );
  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'QuizAI',
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerBackground: () => gradient,
        }} 
      />
      <Stack.Screen 
        name="topic-select" 
        options={{ 
          title: 'Choose Topic',
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerBackground: () => gradient,
        }} 
      />
      <Stack.Screen 
        name="level-select" 
        options={{ 
          title: 'Choose Difficulty',
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerBackground: () => gradient,
        }} 
      />
      <Stack.Screen 
        name="quiz" 
        options={{ 
          title: 'Quiz',
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerBackground: () => gradient,
        }} 
      />
      <Stack.Screen 
        name="scores" 
        options={{ 
          title: 'Results',
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: 'bold' },
          headerBackground: () => gradient,
        }} 
      />
    </Stack>
  );
}
