import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ForgotPasswordScreen() {
  const [email, setEmail] = useState("");
  const [emailValid, setEmailValid] = useState(true);

  const validateEmail = (text: string) => {
    setEmail(text);
    setEmailValid(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forgot password</Text>
      <Text style={styles.desc}>
        Please, enter your email address. You will receive a link to create a
        new password via email.
      </Text>
      <View
        style={[
          styles.inputBox,
          !emailValid && email.length > 0 ? styles.inputError : null,
        ]}
      >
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
      {!emailValid && email.length > 0 && (
        <Text style={styles.errorText}>
          Not a valid email address. Should be your@email.com
        </Text>
      )}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>SEND</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 24 },
  backBtn: { marginBottom: 16 },
  backArrow: { fontSize: 24 },
  title: { fontSize: 32, fontWeight: "bold", marginBottom: 24, color: "#222" },
  desc: { color: "#444", marginBottom: 16 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    backgroundColor: "#f7f7f7",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#eee",
  },
  input: { flex: 1, padding: 16, fontSize: 16, color: "#222" },
  check: { marginRight: 16, fontSize: 20 },
  inputError: { borderColor: "#e53935", borderWidth: 1 },
  errorText: { color: "#e53935", marginBottom: 8, marginLeft: 8 },
  button: {
    backgroundColor: "#e53935",
    borderRadius: 24,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 16,
    shadowColor: "#e53935",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 18 },
});
