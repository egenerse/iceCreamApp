import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Card({ cardInfo }) {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => navigation.navigate("IceMakerDetailScreen", { cardInfo })}
    >
      <Text style={styles.name}>{cardInfo.name}</Text>
      <Text style={styles.location}>{cardInfo.location}</Text>
    </TouchableOpacity>
  );
}

// Create card component:
// - Color: #D463F0
// - Contains Textbox for „Name of Icemaker“ - Contains Textbox for „Location“
// - Text-Container has padding of: 20px

// „Name of Icemaker“ styling:
// - Font: „Barlow“ (attached) - Weight: Extrabold
// - Size: 20px
// - Lineheight: 30px
// - Letter-spacing: 0.5px - Uppercase

// „Location“ styling:
// - Font: „Barlow“ (attached) - Weight: Regular
// - Size: 15px
// - Lineheight: 20px

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#D463F0",
    borderRadius: 20,
    padding: 20,
    marginBottom: 10,
  },
  headerView: {
    height: 240,
    width: "100%",
    paddingBottom: 10,
  },
  name: {
    fontFamily: "BarlowExtraBold",
    fontSize: 20,
    lineHeight: 30,
    letterSpacing: 0.5,
    color: "white",
    textTransform: "uppercase",
  },
  location: {
    color: "white",
    fontFamily: "BarlowRegular",
    fontSize: 15,
    lineHeight: 20,
  },
});
