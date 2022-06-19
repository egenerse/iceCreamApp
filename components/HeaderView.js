import { View, Text, StyleSheet, Image } from "react-native";

export default HeaderView = () => {
  return (
    <View style={styles.headerView}>
      <Image
        source={require("../asset/hero_image.png")}
        style={{ width: "100%", height: "100%", resizeMode: "cover" }}
      />

      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            letterSpacing: 0.5,
            fontFamily: "BarlowExtraBold",
            fontSize: 25,
            textTransform: "uppercase",
            paddingHorizontal: 20,
            textAlign: "center",
          }}
        >
          BUILD UP YOUR ICE CREAM UNIVERSE
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerView: {
    height: 240,
    width: "100%",
    paddingBottom: 10,
  },
});
