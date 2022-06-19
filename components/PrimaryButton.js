import { useNavigation } from "@react-navigation/native";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function PrimaryButton({
  text,
  textStyle,
  cointainerStyle,
  onPress,
}) {
  const navigation = useNavigation();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.button, cointainerStyle]}
    >
      <Text style={[styles.text, textStyle]}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#49DCFF",
    maxWidth: "100%",
    height: 48,
    marginBottom: 10,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  text: {
    color: "white",
    fontFamily: "BarlowExtraBold",
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0.5,
    paddingHorizontal: 20,
    textTransform: "uppercase",
  },
});
