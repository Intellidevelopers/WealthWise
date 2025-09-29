import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const subjects = [
  { id: '1', name: 'React Native', progress: 0.6 },
  { id: '2', name: 'Forex Trading', progress: 0.3 },
  { id: '3', name: 'Graphics Design', progress: 0.8 },
];

const StudyTracker = () => {
  const [streak, setStreak] = useState(5);

  const renderSubject = ({ item }: { item: typeof subjects[0] }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.subject}>{item.name}</Text>
        <Text style={styles.percentage}>{Math.round(item.progress * 100)}%</Text>
      </View>

      {/* Progress Bar */}
      <View style={styles.progressBackground}>
        <View style={[styles.progressFill, { width: `${item.progress * 100}%` }]} />
      </View>

      <TouchableOpacity style={styles.studyBtn}>
        <Ionicons name="play-circle" size={20} color="#fff" />
        <Text style={styles.studyBtnText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>📚 Study Tracker</Text>
        <Text style={styles.subtitle}>Track your daily learning progress</Text>
      </View>

      {/* Streak Section */}
      <View style={styles.streakBox}>
        <Ionicons name="flame" size={28} color="#f97316" />
        <Text style={styles.streakText}>{streak}-Day Streak</Text>
      </View>

      {/* Subject List */}
      <FlatList
        data={subjects}
        renderItem={renderSubject}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default StudyTracker;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    paddingHorizontal: 16,
    paddingTop: 50,
  },
  header: {
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  streakBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff7ed',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
  },
  streakText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ea580c',
    marginLeft: 8,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  subject: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  percentage: {
    fontSize: 14,
    color: '#6b7280',
  },
  progressBackground: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  studyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6366f1',
    paddingVertical: 8,
    borderRadius: 10,
    justifyContent: 'center',
  },
  studyBtnText: {
    color: '#fff',
    fontWeight: '600',
    marginLeft: 6,
  },
});
