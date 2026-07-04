import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import AppButton from '../components/AppButton';
import EmptyState from '../components/EmptyState';
import ScreenHeader from '../components/ScreenHeader';
import { userApi } from '../services/api';
import { colors } from '../theme/colors';
import { validateEmail } from '../utils/format';

const emptyForm = {
  username: '',
  email: '',
  password: '',
};

export default function UsersScreen({ navigation }) {
  const token = useSelector((state) => state.auth.token);
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  const loadUsers = useCallback(async () => {
    if (!token) return;

    try {
      setIsLoading(true);
      const data = await userApi.getUsers();
      setUsers(data);
    } catch (error) {
      Alert.alert('Error', 'Could not load users.');
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const validateForm = () => {
    if (!form.username.trim() || !form.email.trim() || !form.password.trim()) {
      Alert.alert('Missing information', 'Username, email and password are required.');
      return false;
    }

    if (!validateEmail(form.email)) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return false;
    }

    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      setIsSaving(true);
      if (isEditing) {
        const updated = await userApi.updateUser(editingId, { id: editingId, ...form });
        setUsers((current) =>
          current.map((user) =>
            user.id === editingId ? { ...user, ...form, ...updated, id: editingId } : user,
          ),
        );
        Alert.alert('Updated', 'User was updated successfully.');
      } else {
        const created = await userApi.createUser(form);
        const nextId =
          typeof created?.id === 'number'
            ? created.id
            : Math.max(0, ...users.map((user) => Number(user.id) || 0)) + 1;
        setUsers((current) => [{ ...form, ...created, id: nextId }, ...current]);
        Alert.alert('Created', 'User was created successfully.');
      }
      resetForm();
    } catch (error) {
      Alert.alert('Error', 'Could not save user.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = (user) => {
    setEditingId(user.id);
    setForm({
      username: user.username || '',
      email: user.email || '',
      password: user.password || '',
    });
  };

  const handleDelete = (user) => {
    Alert.alert('Delete user', `Delete ${user.username}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await userApi.deleteUser(user.id);
            setUsers((current) => current.filter((item) => item.id !== user.id));
            if (editingId === user.id) {
              resetForm();
            }
            Alert.alert('Deleted', 'User was deleted successfully.');
          } catch (error) {
            Alert.alert('Error', 'Could not delete user.');
          }
        },
      },
    ]);
  };

  if (!token) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <ScreenHeader title="Users" subtitle="Login required for CRUD actions" />
        <EmptyState
          icon="lock-closed-outline"
          title="User management is locked"
          message="Login in Profile to load and manage FakeStoreAPI users."
        />
        <View style={styles.lockFooter}>
          <AppButton title="Go to Login" onPress={() => navigation.navigate('MainTabs', { screen: 'Profile' })} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.keyboard}
      >
        <ScreenHeader
          title="Users"
          subtitle="GET, POST, PUT and DELETE /users"
          right={
            <Pressable style={styles.refreshButton} onPress={loadUsers}>
              <Ionicons name="refresh" size={21} color={colors.text} />
            </Pressable>
          }
        />
        {isLoading ? (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={colors.accent} />
          </View>
        ) : (
          <FlatList
            data={users}
            keyExtractor={(item, index) => `${item.id}-${index}`}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              <View style={styles.formPanel}>
                <Text style={styles.formTitle}>{isEditing ? `Update user #${editingId}` : 'Add new user'}</Text>
                <Text style={styles.label}>Username</Text>
                <TextInput
                  value={form.username}
                  onChangeText={(value) => updateField('username', value)}
                  style={styles.input}
                  placeholder="john_doe"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="none"
                />
                <Text style={styles.label}>Email</Text>
                <TextInput
                  value={form.email}
                  onChangeText={(value) => updateField('email', value)}
                  style={styles.input}
                  placeholder="john@example.com"
                  placeholderTextColor={colors.muted}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
                <Text style={styles.label}>Password</Text>
                <TextInput
                  value={form.password}
                  onChangeText={(value) => updateField('password', value)}
                  style={styles.input}
                  placeholder="pass123"
                  placeholderTextColor={colors.muted}
                  secureTextEntry
                />
                <View style={styles.formActions}>
                  {isEditing ? (
                    <AppButton title="Cancel" variant="outline" onPress={resetForm} style={styles.formButton} />
                  ) : null}
                  <AppButton
                    title={isEditing ? 'Update User' : 'Create User'}
                    onPress={handleSave}
                    loading={isSaving}
                    style={styles.formButton}
                  />
                </View>
              </View>
            }
            ListEmptyComponent={
              <EmptyState title="No users" message="Use the form above to create a user." />
            }
            renderItem={({ item }) => (
              <View style={styles.userRow}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {(item.username || item.email || '?').charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View style={styles.userBody}>
                  <Text style={styles.username} numberOfLines={1}>
                    {item.username || `User #${item.id}`}
                  </Text>
                  <Text style={styles.email} numberOfLines={1}>
                    {item.email || 'No email'}
                  </Text>
                  <Text style={styles.password} numberOfLines={1}>
                    Password: {item.password || 'not returned'}
                  </Text>
                </View>
                <View style={styles.rowActions}>
                  <Pressable style={styles.rowButton} onPress={() => handleEdit(item)}>
                    <Ionicons name="create-outline" size={19} color={colors.accent} />
                  </Pressable>
                  <Pressable style={styles.rowButton} onPress={() => handleDelete(item)}>
                    <Ionicons name="trash-outline" size={19} color={colors.price} />
                  </Pressable>
                </View>
              </View>
            )}
          />
        )}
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
  refreshButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockFooter: {
    padding: 20,
  },
  list: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    gap: 12,
  },
  formPanel: {
    padding: 16,
    borderRadius: 8,
    backgroundColor: colors.surface,
    marginBottom: 12,
  },
  formTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '900',
    marginBottom: 4,
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '800',
    marginBottom: 7,
    marginTop: 12,
  },
  input: {
    minHeight: 48,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: 13,
    color: colors.text,
    fontSize: 15,
  },
  formActions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  formButton: {
    flex: 1,
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: colors.background,
    fontSize: 17,
    fontWeight: '900',
  },
  userBody: {
    flex: 1,
  },
  username: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '900',
  },
  email: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 3,
  },
  password: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 3,
  },
  rowActions: {
    flexDirection: 'row',
    gap: 8,
  },
  rowButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
