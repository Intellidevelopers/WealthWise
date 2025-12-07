import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Linking } from 'react-native';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../components/colors';

const Help = () => {
  const navigation = useNavigation();

  const faqs = [
    { question: 'How do I reset my password?', answer: 'Go to login screen > Reset Password > follow the prompt.' },
    { question: 'How do I contact support?', answer: 'Use the contact on your Help Center to reach us anytime.' },
    { question: 'How do I delete my account?', answer: 'Navigate to Account Settings > Delete Account.' },
  ];

  const handleEmail = () => {
    const email = 'Support@wealthwiseedu.com';
    Linking.openURL(`mailto:${email}?subject=Support Request&body=Hello, I need help with...`);
  };

  const handleWhatsApp = () => {
    const phone = '+2348130895037'; // change to your business number
    const message = 'Hello, I need help with my account.';
    Linking.openURL(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>

        <MaterialIcons name="help" size={50} color={colors.primary} />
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

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.primary }]} onPress={handleEmail}>
          <Feather name="mail" size={20} color="#fff" />
          <Text style={styles.actionText}>Email Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.actionButton, { backgroundColor: colors.whatsapp }]} onPress={handleWhatsApp}>
          <Feather name="message-circle" size={20} color="#fff" />
          <Text style={styles.actionText}>WhatsApp Chat</Text>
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
    backgroundColor: colors.label,
    paddingTop: 50,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    padding: 14,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 30,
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
    padding: 18,
    borderRadius: 30,
    marginBottom: 12,
  },
  actionText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
});
