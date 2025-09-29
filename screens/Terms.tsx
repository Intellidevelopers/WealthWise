import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const Terms = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#6b21a8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms & Conditions</Text>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
        <Text style={styles.sectionText}>
          By accessing or using the WealthWise learning app, you agree to comply with and be bound by these Terms & Conditions. 
          If you do not agree, you may not use our services.
        </Text>

        <Text style={styles.sectionTitle}>2. User Responsibilities</Text>
        <Text style={styles.sectionText}>
          You agree to use the app only for lawful purposes and in a way that does not infringe the rights of others 
          or restrict their use and enjoyment of the app.
        </Text>

        <Text style={styles.sectionTitle}>3. Account & Security</Text>
        <Text style={styles.sectionText}>
          You are responsible for maintaining the confidentiality of your account information and for all activities 
          under your account. Notify us immediately if you suspect unauthorized use.
        </Text>

        <Text style={styles.sectionTitle}>4. Intellectual Property</Text>
        <Text style={styles.sectionText}>
          All content, trademarks, and materials available on WealthWise are the property of WealthWise or its licensors 
          and are protected by copyright and intellectual property laws.
        </Text>

        <Text style={styles.sectionTitle}>5. Payments & Subscriptions</Text>
        <Text style={styles.sectionText}>
          Some services may require payment. By subscribing, you agree to provide accurate payment details and authorize 
          recurring charges if applicable.
        </Text>

        <Text style={styles.sectionTitle}>6. Termination of Use</Text>
        <Text style={styles.sectionText}>
          WealthWise reserves the right to suspend or terminate your account at any time for violating these Terms 
          or engaging in fraudulent activities.
        </Text>

        <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
        <Text style={styles.sectionText}>
          WealthWise will not be held liable for any direct, indirect, incidental, or consequential damages resulting 
          from your use of the app.
        </Text>

        <Text style={styles.sectionTitle}>8. Changes to Terms</Text>
        <Text style={styles.sectionText}>
          We may update these Terms from time to time. Continued use of the app after updates means you accept the revised Terms.
        </Text>

        <Text style={styles.sectionTitle}>9. Contact Us</Text>
        <Text style={styles.sectionText}>
          For any questions about these Terms, please contact us at:{'\n'}
          <Text style={styles.email}>support@wealthwise.com</Text>
        </Text>

        <Text style={styles.footer}>Last updated: September 2025</Text>
      </ScrollView>
    </View>
  );
};

export default Terms;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: '#f3e8ff',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  backButton: {
    marginRight: 10,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111827',
  },
  content: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6b21a8',
    marginTop: 16,
    marginBottom: 6,
  },
  sectionText: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  email: {
    color: '#2563eb',
    fontWeight: '600',
  },
  footer: {
    marginTop: 20,
    fontSize: 12,
    textAlign: 'center',
    color: '#9ca3af',
  },
});
