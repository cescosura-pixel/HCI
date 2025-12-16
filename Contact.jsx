import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { Stack } from "expo-router";

export default function Contact() {
  return (
    <>
      <Stack.Screen options={{ headerTitle: "Contact Me"}} />
        {/* Contact Form */}
        <View style={styles.contactBox}>
          <Text style={styles.heading}>Contact Me!</Text>
          <Text style={styles.subheading}>Report here all your Concerns & Suggestions</Text>

          <TextInput
            placeholder="Input Here Your Concerns"
            style={styles.input}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
          />

          <TouchableOpacity style={styles.button}>
            <Text style={styles.buttonText}>Submit</Text>
          </TouchableOpacity>
        </View>
    
    </>
  );
}

const styles = StyleSheet.create({
 
  contactBox: {
    borderWidth: 2,
    borderColor: "#000",
    backgroundColor: "skyblue",
    borderRadius: 30,
    padding: 20,
    width: "90%",
    shadowColor: "wheat",
    shadowOffset: { width: 15, height: 15 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    alignItems: "center",
    margin: "auto",
  },
  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subheading: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "90%",
    borderRadius: 30,
    height: 100,
    paddingHorizontal: 15,
    backgroundColor: "#fff",
    marginBottom: 20,
    textAlignVertical: "top",
  },
  button: {
    backgroundColor: "green",
    width: 120,
    height: 50,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "black",
    shadowOffset: { width: 2, height: 2 },
    shadowOpacity: 0.8,
    shadowRadius: 1,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
