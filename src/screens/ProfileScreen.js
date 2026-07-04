import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useDispatch, useSelector } from "react-redux";
import AppButton from "../components/AppButton";
import ScreenHeader from "../components/ScreenHeader";
import { loginUser, logoutUser, restoreToken } from "../store/authSlice";
import { colors } from "../theme/colors";

export default function ProfileScreen({ navigation }) {
  const dispatch = useDispatch();
  const { token, isLoading, error } = useSelector((state) => state.auth);
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");

  useEffect(() => {
    dispatch(restoreToken());
  }, [dispatch]);

  const handleLogin = () => {
    dispatch(loginUser({ username, password }));
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScreenHeader title="Profile" subtitle="FakeStoreAPI authentication" />
      <View style={styles.panel}>
        {token ? (
          <>
            <View style={styles.successBadge}>
              <Text style={styles.successText}>Logged in</Text>
            </View>
            <Text style={styles.statusTitle}>Authenticated session</Text>
            <Text style={styles.statusText}>
              User CRUD is unlocked. You can load, create, update and delete
              users through FakeStoreAPI.
            </Text>
            {/* <Text style={styles.token} numberOfLines={3}>
              {token}
            </Text> */}
            <AppButton
              title="Manage Users"
              onPress={() => navigation.navigate("Users")}
              style={styles.actionGap}
            />
            <AppButton
              title="Logout"
              variant="outline"
              onPress={() => dispatch(logoutUser())}
            />
          </>
        ) : (
          <>
            <View style={styles.lockBadge}>
              <Text style={styles.lockText}>Not logged in</Text>
            </View>
            <Text style={styles.statusTitle}>User CRUD is locked</Text>
            <Text style={styles.statusText}>
              Login first to access user management. Demo credentials are filled
              in for quick testing.
            </Text>
            <Text style={styles.label}>Username</Text>
            <TextInput
              value={username}
              onChangeText={setUsername}
              style={styles.input}
              autoCapitalize="none"
              placeholderTextColor={colors.muted}
            />
            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              secureTextEntry
              placeholderTextColor={colors.muted}
            />
            {error ? <Text style={styles.error}>{error}</Text> : null}
            <AppButton
              title="Login"
              onPress={handleLogin}
              loading={isLoading}
            />
            <AppButton
              title="View Locked Users Screen"
              variant="outline"
              onPress={() => navigation.navigate("Users")}
              style={styles.actionGap}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  panel: {
    margin: 20,
    padding: 18,
    borderRadius: 8,
    backgroundColor: colors.surface,
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    minHeight: 50,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.background,
    paddingHorizontal: 14,
    color: colors.text,
    fontSize: 15,
  },
  error: {
    color: colors.price,
    fontSize: 13,
    marginTop: 12,
    marginBottom: 4,
  },
  successBadge: {
    alignSelf: "flex-start",
    borderRadius: 16,
    backgroundColor: "#E8F7EF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 14,
  },
  successText: {
    color: colors.success,
    fontWeight: "800",
  },
  token: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 18,
  },
  lockBadge: {
    alignSelf: "flex-start",
    borderRadius: 16,
    backgroundColor: "#FFF1F1",
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginBottom: 14,
  },
  lockText: {
    color: colors.price,
    fontWeight: "800",
  },
  statusTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: "900",
    marginBottom: 6,
  },
  statusText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 10,
  },
  actionGap: {
    marginBottom: 12,
    marginTop: 6,
  },
});
