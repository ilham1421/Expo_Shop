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

export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailValid, setEmailValid] = useState(true);

  const validateEmail = (text: string) => {
    setEmail(text);
    setEmailValid(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text));
  };

  const handleSignUp = async () => {
    if (!name || !email || !password || !emailValid) {
      Alert.alert("Error", "Please fill all fields with valid data.");
      return;
    }
    const user = { name, email, password };
    await AsyncStorage.setItem("user", JSON.stringify(user));
    Alert.alert("Sign up successful!", "Please login.");
    router.push("/Login");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign up</Text>
      <View style={styles.inputBox}>
        <TextInput
          style={styles.input}
          placeholder="Name"
          value={name}
          onChangeText={setName}
          placeholderTextColor="#bbb"
        />
        {name.length > 0 && <Text style={styles.check}>✓</Text>}
      </View>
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
        <Text style={styles.linkText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => router.push("/Login")}>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.button} onPress={handleSignUp}>
        <Text style={styles.buttonText}>SIGN UP</Text>
      </TouchableOpacity>
      <Text style={styles.socialText}>Or sign up with social account</Text>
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
  backBtn: { marginBottom: 16 },
  backArrow: { fontSize: 24 },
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
  check: { marginRight: 16, fontSize: 20, color: "green" },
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
// ...existing code...
