import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 24,
    color: "#222",
  },
  backBtn: {
    marginBottom: 8,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  backIcon: { fontSize: 22, color: "#222" },
  label: { color: "#9E9E9E", fontSize: 13, marginBottom: 6 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#EEE",
    borderRadius: 12,
    marginBottom: 16,
    paddingHorizontal: 12,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: "#333",
  },
  checkBubble: {
    width: 22,
    height: 22,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  checkText: { color: "#fff", fontSize: 14, fontWeight: "bold" },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  forgotRow: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    marginBottom: 24,
  },
  linkText: { color: "#E53935", fontSize: 15 },
  arrow: { fontSize: 20, color: "#E53935", marginLeft: 8 },
  button: {
    backgroundColor: "#E53935",
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 18,
    shadowColor: "#E53935",
    shadowOpacity: 0.28,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  socialText: {
    textAlign: "center",
    color: "#888",
    marginBottom: 12,
  },
  socialRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
  },
  socialBtn: {
    backgroundColor: "#fff",
    borderRadius: 28,
    paddingVertical: 10,
    paddingHorizontal: 18,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: "#EEE",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  socialIcon: {
    width: 24,
    height: 24,
  },
});

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailValid, setEmailValid] = useState(true);

  const validateEmail = (text: string) => {
    setEmail(text);
    setEmailValid(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
        <Text style={styles.backIcon}>‹</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.label}>Email</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={validateEmail}
          placeholderTextColor="#bbb"
        />
        {email.length > 0 && (
          <View
            style={[
              styles.checkBubble,
              { backgroundColor: emailValid ? "#2ecc71" : "#E53935" },
            ]}
          >
            <Text style={styles.checkText}>{emailValid ? "✓" : "✗"}</Text>
          </View>
        )}
      </View>
      <Text style={styles.label}>Password</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholderTextColor="#bbb"
        />
      </View>
      <TouchableOpacity
        style={styles.forgotRow}
        onPress={() => router.push("/forgot-password")}
      >
        <Text style={styles.linkText}>Forgot your password?</Text>
        <Text style={styles.arrow}>→</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.button}
        onPress={async () => {
          if (!email || !password || !emailValid) return;
          const userStr = await AsyncStorage.getItem("user");
          if (!userStr) {
            Alert.alert("Login Failed", "User not found.");
            return;
          }
          const user = JSON.parse(userStr);
          if (user.email === email && user.password === password) {
            Alert.alert("Login Success", `Welcome, ${user.name}!`);
            router.push("/Main");
          } else {
            Alert.alert("Login Failed", "Email or password incorrect.");
          }
        }}
      >
        <Text style={styles.buttonText}>LOGIN</Text>
      </TouchableOpacity>
      <Text style={styles.socialText}>Or login with social account</Text>
      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialBtn}>
          <Image
            source={require("../assets/images/Icon-google.png")}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Image
            source={require("../assets/images/icon-fb.png")}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}
