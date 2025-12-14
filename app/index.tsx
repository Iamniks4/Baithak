import { AntDesign } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ImageBackground,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
const images = {
  celebration: require("../assets/celebration.png"),
  wave: require("../assets/wave_hand.png"),
};

export default function HomeScreen() {
  return (
    <>
      <ImageBackground
        style={styles.screen}
        resizeMode="cover"
        source={require("../assets/images/baithak_bg.png")}
        imageStyle={{ opacity: 0.6, height: "100%", width: "100%" }}
      >
        <View style={{ bottom: 120 }}>
          <Image
            source={images.wave}
            style={styles.wave_hand_image}
            resizeMode="cover"
          />
          <Text style={styles.baithakText}>Baithak!!</Text>
        </View>
        <TouchableOpacity onPress={() => console.log("Getting started!!")}>
          <View style={styles.container}>
            <Image
              source={images.celebration}
              style={styles.celebration_image}
              resizeMode="cover"
            />
            <Text style={{ color: "white", fontSize: 20, marginRight: 10 }}>
              Get started
            </Text>
            <AntDesign name="arrow-right" color={"white"} size={20} />
          </View>
        </TouchableOpacity>
      </ImageBackground>
    </>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f3eac8",
    alignItems: "center",
    justifyContent: "center",
  },
  wave_hand_image: {
    height: 120,
    width: 120,
  },
  baithakText: {
    fontFamily: "Kalam-Bold",
    color: "white",
    fontSize: 30,
  },
  bottomItem: {},
  container: {
    display: "flex",
    flexDirection: "row",
    top: 250,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "blue",
    paddingInline: 100,
    paddingBlock: 15,
    borderRadius: 150,
  },
  celebration_image: {
    height: 20,
    width: 20,
  },
});
