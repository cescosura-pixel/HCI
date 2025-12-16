import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import BackgroundImg from "../assets/img/Bg-login.jpeg";

export default function LoginScreen() {
  const navigation = useNavigation();

  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [showPass, setShowPass] = useState(false);

 const ValidateInput = () => {
  // Check if fields are empty first
  if (!user.trim() || !pass.trim()) {
    Alert.alert("Error", "Fill out the fields correctly");
    return;
  }

  // Check if username is a Gmail address
  if (!user.endsWith("@gmail.com")) {
    Alert.alert(
      "Invalid Username",
      "Username must be a Gmail address (example@gmail.com)"
    );
    return;
  }

  // Navigate to Account screen
  navigation.navigate("User"); // Use route name only
};

  return (
    <ImageBackground
      source={BackgroundImg}
      style={styles.background}
    >
      <View style={styles.container}>
        <View style={styles.loginCard}>

          <Text style={styles.title}>Login</Text>

          <Text style={styles.label}>Username</Text>
          <TextInput
            style={styles.input}
            placeholder="gab@gmail.com"
            placeholderTextColor="#999"
            value={user}
            onChangeText={setUser}
            autoCapitalize="none"
          />

          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="**********"
            placeholderTextColor="#999"
            secureTextEntry={!showPass}
            value={pass}
            onChangeText={setPass}
          />

          <View style={styles.optionsRow}>
            <TouchableOpacity onPress={() => setShowPass(!showPass)}>
              <Text style={styles.optionText}>
                {showPass ? "Hide Password" : "Show Password"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.forgot}>Forgot Password?</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.signInBtn} onPress={ValidateInput}>
            <Text style={styles.signInText}>Sign In</Text>
          </TouchableOpacity>

          <Text style={styles.registerText}>
            Create Account? <Text style={styles.link}>Register</Text>
          </Text>

        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  loginCard: {
    backgroundColor: "rgba(95, 81, 81, 0.58)",
    borderRadius: 20,
    padding: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    fontFamily: "Times New Roman",
    color: "#fff",
    textAlign: "center",
    marginBottom: 25,
  },
  label: {
    color: "#fff",
    marginBottom: 5,
  },
  input: {
    height: 45,
    backgroundColor: "#fff",
    borderRadius: 40,
    paddingHorizontal: 20,
    marginBottom: 15,
  },
  optionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  optionText: {
    color: "#fff",
    fontSize: 13,
  },
  forgot: {
    color: "#fff",
    fontSize: 13,
    textDecorationLine: "underline",
  },
  signInBtn: {
    height: 45,
    width: 120,
    alignSelf: "center",
    borderRadius: 40,
    backgroundColor: "#4caf50",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
  },
  signInText: {
    color: "#fff",
    fontWeight: "600",
  },
  registerText: {
    color: "#fff",
    textAlign: "center",
    marginTop: 25,
  },
  link: {
    color: "#59f8c8ff",
    fontWeight: "600",
  },
});
