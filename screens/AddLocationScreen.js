import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ScrollView,
} from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import { actionCreator } from "../reducers/icecreamReducer";

export default function AddLocationScreen({ navigation, route }) {
  const [name, setName] = React.useState("");
  const [location, setLocation] = React.useState("");
  const [flavor, setFlavor] = React.useState("");

  const { dispatch } = route.params;

  const clearState = React.useCallback(() => {
    setName("");
    setLocation("");
    setFlavor("");
    navigation.navigate("HomeScreen");
  }, []);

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
      <ScrollView
        style={{
          padding: 20,
          flexDirection: "column",
        }}
      >
        <TextInput
          style={styles.input}
          onChangeText={(text) => setName(text)}
          placeholder="Name"
        />
        <TextInput
          style={styles.input}
          onChangeText={(text) => setLocation(text)}
          placeholder="Location"
        />
        <TextInput
          style={styles.input}
          onChangeText={(text) => setFlavor(text)}
          placeholder="Flavor(comma seperated)"
        />
      </ScrollView>

      <PrimaryButton
        text="SAVE"
        cointainerStyle={{
          backgroundColor: "white",
          position: "absolute",
          bottom: 20,
          left: 20,
          right: 20,
        }}
        textStyle={{ color: "hotpink" }}
        onPress={() => {
          dispatch(actionCreator.addShop({ name, location, flavor }));
          clearState();
        }}
      />
    </SafeAreaView>
  );
}

// Create back icon-button component:
// - size: 48x48 px
// - Add icon-asset (attached) - Position on top left
// - Add padding bottom: 20px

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
  input: { marginBottom: 20, borderBottomWidth: 1 },
});
