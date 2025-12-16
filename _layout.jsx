import { Link, Stack } from "expo-router";
import { useState } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import Logo from "../assets/img/Logo.jpg";

export default function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <Stack
      screenOptions={{
        header: () => (
          <View style={styles.header}>
            {/* Logo and Title */}
            <View style={styles.left}>
              <Image source={Logo} style={styles.logo} />
              <Text style={styles.title}>Baybayon</Text>
            </View>

            {/* Search bar */}
            <TextInput
              placeholder="Search Your Location"
              style={styles.searchInput}
            />

            {/* Hamburger / Nav Button */}
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => setMenuOpen(!menuOpen)}
            >
              <Text style={styles.navText}>{menuOpen ? "✕" : "☰"}</Text>
            </TouchableOpacity>

            {/* Dropdown Menu */}
            {menuOpen && (
              <View style={styles.navMenu}>
  <Link href="/" asChild>
    <TouchableOpacity style={styles.navItem}>
      <Text style={styles.navTextItem}>Home</Text>
    </TouchableOpacity>
  </Link>

  <Link href="/AboutUs" asChild>
    <TouchableOpacity style={styles.navItem}>
      <Text style={styles.navTextItem}>About Us</Text>
    </TouchableOpacity>
  </Link>

  <Link href="/Contact" asChild>
    <TouchableOpacity style={styles.navItem}>
      <Text style={styles.navTextItem}>Contact</Text>
    </TouchableOpacity>
  </Link>
</View>

            )}
          </View>
        ),
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="AboutUs" />
      <Stack.Screen name="Contact" />
    </Stack>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#2749df",
    padding: 12,
    marginTop: 30,
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 55,
    height: 55,
    borderRadius: 50,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontStyle: "italic",
    textShadowColor: "white",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
    marginLeft: 10,
  },
  searchInput: {
    flex: 1,
    marginHorizontal: 10,
    backgroundColor: "white",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 40,
  },
  navButton: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#91bdc5",
    alignItems: "center",
    justifyContent: "center",
  },
  navText: {
    fontSize: 24,
    color: "black",
  },
  navMenu: {
    position: "absolute",
    top: 70,
    right: 10,
    backgroundColor: "gray",
    borderRadius: 10,
    paddingVertical: 5,
    zIndex: 1000,
  },
  navItem: {
    paddingVertical: 10,
    paddingHorizontal: 15,
  },
  navTextItem: {
    color: "white",
    fontSize: 16,
  },
});
