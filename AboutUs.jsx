import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, ImageBackground } from "react-native";
import { Link } from "expo-router";
import MyProfile from "../assets/img/MyProfile.jpg";
import BackgroundImg from "../assets/img/Sunset.jpg";

export default function AboutUs() {
  return (
   <ImageBackground source={BackgroundImg} style={styles.background}>
    <ScrollView style={styles.container}>
     
      {/* Creator Section */}
      <Text style={styles.heading}>Creator</Text>
      <Image source={MyProfile} style={styles.profile} />
   
      <View style={styles.content}>
        <Text style={styles.subtitle}>Hi I'm</Text>
        <Text style={styles.name}>Mr. Cheessy Gabriel C. Escosura</Text>

        <Text style={styles.description}>
          I made this website for the Surfing Community. This website is reliable in terms of accuracy of the tide of the day. The new features also allow users to interact with nearby users.
        </Text>
      </View>
    </ScrollView>  </ImageBackground>
  );

}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffffc2",
    padding: 10,
  },
   background: {
    flex: 1, 
    resizeMode: "cover", 
  },
  nav: {
    flexDirection: "row",
    justifyContent: "flex-start",
    marginBottom: 20,
    gap: 15,
  },
  navItem: {
    backgroundColor: "blue",
    paddingVertical: 5,
    paddingHorizontal: 15,
    borderRadius: 10,
    shadowColor: "#0f66ad",
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 0.8,
    shadowRadius: 3,
  },
  navText: {
    color: "white",
    fontWeight: "bold",
    textDecorationLine: "none",
  },
  heading: {
    fontSize: 36,
    fontWeight: "bold",
    color: "blue",
    textAlign: "center",
    textShadowColor: "blue",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 2,
    marginBottom: 20,
  },
  profile: {
    width: 150,
    height: 150,
    borderRadius: 75,
    alignSelf: "center",
    marginBottom: 20,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "black",
    marginBottom: 5,
  },
  name: {
    fontSize: 23,
    fontStyle: "italic",
    color: "blue",
    marginBottom: 15,
  },
  description: {
    fontSize: 18,
    fontWeight: "bold",
    backgroundColor: "#ffffffc2",
    padding: 15,
    borderRadius: 25,
    textAlign: "center",
  },
});
