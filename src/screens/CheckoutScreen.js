import React, { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import AppButton from '../components/AppButton';
import ScreenHeader from '../components/ScreenHeader';
import { clearCart, selectCartTotal } from '../store/cartSlice';
import { colors } from '../theme/colors';
import { formatCurrency, validateEmail } from '../utils/format';

export default function CheckoutScreen({ navigation }) {
  const dispatch = useDispatch();
  const total = useSelector(selectCartTotal);
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
  });

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleCheckout = () => {
    if (!form.name.trim() || !form.email.trim() || !form.address.trim()) {
      Alert.alert('Missing information', 'Please fill in name, email and address.');
      return;
    }

    if (!validateEmail(form.email)) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    dispatch(clearCart());
    Alert.alert('Payment success', 'Your order has been placed successfully.', [
      {
        text: 'OK',
        onPress: () => navigation.navigate('MainTabs', { screen: 'Home' }),
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScreenHeader title="Checkout" subtitle={`Order total ${formatCurrency(total)}`} />
        <View style={styles.form}>
          <Text style={styles.label}>Full name</Text>
          <TextInput
            value={form.name}
            onChangeText={(value) => updateField('name', value)}
            style={styles.input}
            placeholder="Nguyen Van A"
            placeholderTextColor={colors.muted}
          />
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={form.email}
            onChangeText={(value) => updateField('email', value)}
            style={styles.input}
            placeholder="you@example.com"
            placeholderTextColor={colors.muted}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={styles.label}>Address</Text>
          <TextInput
            value={form.address}
            onChangeText={(value) => updateField('address', value)}
            style={[styles.input, styles.address]}
            placeholder="Street, ward, city"
            placeholderTextColor={colors.muted}
            multiline
          />
        </View>
        <View style={styles.footer}>
          <AppButton title="Pay Now" onPress={handleCheckout} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboard: {
    flex: 1,
  },
  form: {
    paddingHorizontal: 20,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    minHeight: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 15,
  },
  address: {
    minHeight: 112,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  footer: {
    marginTop: 'auto',
    padding: 20,
  },
});
