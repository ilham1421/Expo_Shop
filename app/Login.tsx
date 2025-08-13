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
      <Text style={styles.title}>Login</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={validateEmail}
          placeholderTextColor="#bbb"
        />
        {email.length > 0 && (
          <Text style={[styles.check, { color: emailValid ? "green" : "red" }]}>
            {emailValid ? "✓" : "✗"}
          </Text>
        )}
      </View>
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
      <View style={styles.rowBetween}>
        <Text style={styles.linkText}>Forgot your password?</Text>
        <TouchableOpacity onPress={() => router.push("/forgot-password")}>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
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
            // You can navigate to home or dashboard here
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

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 24, color: "#222" },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    backgroundColor: "#f7f7f7",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  input: { flex: 1, padding: 16, fontSize: 16, color: "#222" },
  check: { marginRight: 16, fontSize: 20 },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  linkText: { color: "#888", fontSize: 15 },
  arrow: { color: "#e53935", marginLeft: 4, fontSize: 18 },
  button: {
    backgroundColor: "#e53935",
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#e53935",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
  socialText: { textAlign: "center", color: "#888", marginBottom: 16 },
  socialRow: { flexDirection: "row", justifyContent: "center" },
  socialBtn: {
    backgroundColor: "#f7f7f7",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 8,
  },
  socialIcon: { width: 32, height: 32 },
});
