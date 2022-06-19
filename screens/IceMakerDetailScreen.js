import React from "react";
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  SafeAreaView,
  Image,
  View,
  ScrollView,
} from "react-native";

const IceMakerDetailScreen = ({
  navigation,
  route: {
    params: { cardInfo },
  },
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Image
          style={styles.backButtonImage}
          source={require("../asset/arrow_left.png")}
        />
      </TouchableOpacity>
      <ScrollView style={{ padding: 20 }}>
        <Text>{cardInfo.name}</Text>
        <Text>{cardInfo.location}</Text>
        <View style={{ height: 20, width: "100%" }} />

        {cardInfo.flavor.split(",").map((item, index) => {
          return <Text key={index}>{item}</Text>;
        })}
      </ScrollView>
    </SafeAreaView>
  );
};
const styles = StyleSheet.create({
  backButtonImage: {
    width: 48,
    height: 48,
  },
  backButton: {
    width: 48,
    height: 48,
    backgroundColor: "white",
    borderRadius: 24,
    marginBottom: 20,
    marginLeft: 20,
  },
  container: {
    flex: 1,
    backgroundColor: "#D463F0",
  },
});

export default IceMakerDetailScreen;
