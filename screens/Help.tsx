import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons, Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Help = () => {
  const navigation = useNavigation();

  const faqs = [
    { question: 'How do I reset my password?', answer: 'Go to Settings > Security > Reset Password.' },
    { question: 'How do I contact support?', answer: 'Use the contact options below to reach us anytime.' },
    { question: 'How do I delete my account?', answer: 'Navigate to Account Settings > Delete Account.' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#6b21a8" />
        </TouchableOpacity>

        <Ionicons name="help-circle-outline" size={34} color="#6b21a8" />
        <Text style={styles.headerTitle}>Help Center</Text>
        <Text style={styles.headerSubtitle}>
          Find answers to common questions or contact our support team.
        </Text>
      </View>

      {/* FAQ Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
        {faqs.map((faq, index) => (
          <View key={index} style={styles.faqCard}>
            <Text style={styles.faqQuestion}>{faq.question}</Text>
            <Text style={styles.faqAnswer}>{faq.answer}</Text>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.actionButton}>
          <Feather name="mail" size={20} color="#fff" />
          <Text style={styles.actionText}>Email Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#2563eb' }]}>
          <Feather name="message-circle" size={20} color="#fff" />
          <Text style={styles.actionText}>Live Chat</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: '#10b981' }]}>
          <Feather name="book-open" size={20} color="#fff" />
          <Text style={styles.actionText}>View Tutorials</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default Help;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#f3e8ff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: 50,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 14,
    zIndex: 10,
    backgroundColor: '#f6f6',
    borderRadius: 30
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginTop: 10,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#4b5563',
    textAlign: 'center',
    marginTop: 6,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#111827',
  },
  faqCard: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  faqQuestion: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  faqAnswer: {
    fontSize: 13,
    color: '#6b7280',
    marginTop: 4,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#6b21a8',
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});
