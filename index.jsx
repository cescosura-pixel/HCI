import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useNavigation } from "@react-navigation/native";

import ChatIcon from "../assets/img/Chat.jpg";
import IslandImg from "../assets/img/Island.jpg";

export default function Home() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.row}>

        {/* CHAT BUTTON */}
        <TouchableOpacity
          style={styles.btnCustom}
          onPress={() => navigation.navigate("Account")}
        >
          <Image source={ChatIcon} style={styles.iconMsg} />
          <Text style={styles.btnText}>Click Here!</Text>
          <Text style={styles.btnSubText}>Chat with nearby Users</Text>
        </TouchableOpacity>

        {/* TITLE */}
        <View style={styles.titleContainer}>
          <Text style={styles.mainTitle}>
            Today's Tide in General Luna SDN, Philippines
          </Text>
        </View>
      </View>

      {/* ISLAND IMAGE */}
      <View style={styles.islandContainer}>
        <Image source={IslandImg} style={styles.islandImg} />
      </View>

      {/* TIDE CHART */}
      <View style={styles.tideChart}>
        <View style={styles.tideHeader}>
          <Text style={styles.tideHeaderTitle}>Tide Chart</Text>
          <Text style={styles.tideHeaderDate}>December 25, 2025</Text>
        </View>

        <View style={styles.tideBody}>
          <View style={styles.tideRow}>
            <Text style={styles.high}>High Tide</Text>
            <Text style={styles.hitide}>
              7:00 AM Tide Rising{"\n"}9:30 AM High Tide Peak
            </Text>
          </View>

          <View style={styles.tideRow}>
            <Text style={styles.low}>Low Tide</Text>
            <Text style={styles.ltide}>
              12:00 PM Tide Falling{"\n"}3:30 PM Low Tide Peak
            </Text>
          </View>

          {/* VERTICAL LINE */}
          <View style={styles.verticalLine} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },
  btnCustom: {
    width: 150,
    height: 100,
    backgroundColor: "#4a80d6",
    borderRadius: 6,
    padding: 8,
    marginRight: 12,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#1f71dbab",
    shadowOffset: { width: 5, height: 10 },
    shadowOpacity: 0.8,
    shadowRadius: 5,
  },
  iconMsg: {
    width: 50,
    height: 50,
    marginBottom: 4,
  },
  btnText: {
    color: "#fff",
    fontWeight: "bold",
  },
  btnSubText: {
    color: "#fff",
    fontSize: 10,
    textAlign: "center",
  },
  titleContainer: {
    flex: 1,
    justifyContent: "center",
  },
  mainTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0d3c91",
  },
  islandContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  islandImg: {
    width: "70%",
    height: 200,
    borderRadius: 10,
    resizeMode: "cover",
  },
  tideChart: {
    backgroundColor: "#333",
    borderRadius: 16,
    overflow: "hidden",
  },
  tideHeader: {
    backgroundColor: "blue",
    padding: 12,
    alignItems: "center",
  },
  tideHeaderTitle: {
    fontSize: 18,
    color: "white",
    fontWeight: "bold",
  },
  tideHeaderDate: {
    color: "white",
  },
  tideBody: {
    height: 200,
    padding: 12,
    position: "relative",
  },
  tideRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  high: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  low: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  hitide: {
    color: "white",
  },
  ltide: {
    color: "white",
  },
  verticalLine: {
    position: "absolute",
    left: "50%",
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: "white",
  },
});
