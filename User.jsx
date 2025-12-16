import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from "react-native";

/* IMAGES */
import BackgroundImg from "../assets/img/BG-Message.jpg";
import User1 from "../assets/img/Gab.jpg";
import User2 from "../assets/img/User2.jpg";
import User3 from "../assets/img/User3.jpg";
import User4 from "../assets/img/User4.jpg";
import User5 from "../assets/img/User5.jpg";
import User6 from "../assets/img/User6.jpg";
import User7 from "../assets/img/User7.jpg";
import User8 from "../assets/img/User8.jpg";
import User9 from "../assets/img/User9.jpg";

const USERS = [
  { name: "User One", img: User1 },
  { name: "User Two", img: User2 },
  { name: "User Three", img: User3 },
  { name: "User Four", img: User4 },
  { name: "User Five", img: User5 },
  { name: "User Six", img: User6 },
  { name: "User Seven", img: User7 },
  { name: "User Eight", img: User8 },
  { name: "User Nine", img: User9 },
];

const { width } = Dimensions.get("window"); // get screen width

export default function NearbyUsers() {
  const [currentUser, setCurrentUser] = useState(null);
  const [messages, setMessages] = useState({});
  const [input, setInput] = useState("");
  const scrollRef = useRef();

  const sendMessage = () => {
    if (!input.trim() || !currentUser) return;

    setMessages((prev) => ({
      ...prev,
      [currentUser.name]: [
        ...(prev[currentUser.name] || []),
        { text: input, type: "sent" },
      ],
    }));
    setInput("");
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 100);
    return () => clearTimeout(timeout);
  }, [messages, currentUser]);

  return (
    <ImageBackground source={BackgroundImg} style={styles.bg}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* LEFT PANEL */}
        <View style={styles.leftPanel}>
          <View style={styles.header}>
            <Text style={styles.headerText}>NEARBY!</Text>
          </View>

          <ScrollView>
            {USERS.map((user, idx) => (
              <TouchableOpacity
                key={idx}
                style={styles.userItem}
                onPress={() => setCurrentUser(user)}
              >
                <Image source={user.img} style={styles.avatar} />
                <Text style={styles.username}>{user.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* RIGHT PANEL / CHAT */}
        {currentUser && (
          <View style={styles.chatPanel}>
            {/* Chat Header */}
            <View style={styles.chatHeader}>
              <Image source={currentUser.img} style={styles.chatAvatar} />
              <Text style={styles.chatName}>{currentUser.name}</Text>
              <Text style={styles.chatSub}>From Nearby • Real Person</Text>
            </View>

            {/* Chat Messages */}
            <ScrollView
              style={styles.chatMessages}
              ref={scrollRef}
              contentContainerStyle={{ paddingBottom: 10 }}
            >
              {(messages[currentUser.name] || []).map((msg, i) => (
                <View
                  key={i}
                  style={[
                    styles.msgBubble,
                    msg.type === "sent"
                      ? styles.sentMsg
                      : styles.receivedMsg,
                  ]}
                >
                  <Text style={styles.msgText}>{msg.text}</Text>
                </View>
              ))}
            </ScrollView>

            {/* Input Bar */}
            <View style={styles.inputBar}>
              
              <TouchableOpacity style={styles.iconBtn}>
                <Text>🖼️</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconBtn}>
                <Text>GIF</Text>
              </TouchableOpacity>

              <TextInput
                style={styles.input}
                placeholder="Aa"
                value={input}
                onChangeText={setInput}
                onSubmitEditing={sendMessage}
              />
              <TouchableOpacity style={styles.iconBtn}>
                <Text>😊</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconBtn}>
                <Text>≡</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, resizeMode: "cover" },
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  leftPanel: {
    width: width * 0.4, // 40% of screen width
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  header: { padding: 15, borderBottomWidth: 1, borderColor: "#000" },
  headerText: { color: "#fff", fontSize: 22, fontWeight: "bold" },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderColor: "#000",
  },
  avatar: { width: 50, height: 50, borderRadius: 25, marginRight: 12 },
  username: { color: "#fff" },

  chatPanel: { flex: 1, backgroundColor: "#1c1c1ca8", padding: 15 },
  chatHeader: {
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: "#222",
    paddingBottom: 10,
  },
  chatAvatar: { width: 70, height: 70, borderRadius: 35 },
  chatName: { color: "#fff", fontSize: 18, fontWeight: "600", marginTop: 8 },
  chatSub: { color: "#bbb", fontSize: 12 },
  chatMessages: { flex: 1, marginVertical: 10 },

  msgBubble: { padding: 10, borderRadius: 18, marginBottom: 8, maxWidth: "70%" },
  sentMsg: { backgroundColor: "#8d99a4ff", alignSelf: "flex-end" },
  receivedMsg: { backgroundColor: "#555", alignSelf: "flex-start" },
  msgText: { color: "#fff" },

  inputBar: { flexDirection: "row", alignItems: "center" },
  input: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 12,
    height: 40,
    width: 20,
  },
  iconBtn: { padding: 6, marginRight: 8 },
});
