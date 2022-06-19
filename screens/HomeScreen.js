import React from "react";
import { SafeAreaView, View, FlatList, StyleSheet } from "react-native";
import PrimaryButton from "../components/PrimaryButton";
import Card from "../components/Card";
import HeaderView from "../components/HeaderView";
import { initialState, reducer } from "../reducers/icecreamReducer";
import { useNavigation } from "@react-navigation/native";

export default function HomeScreen() {
  const [state, dispatch] = React.useReducer(reducer, initialState);
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <HeaderView />

      <FlatList
        style={{ marginHorizontal: 20 }}
        data={state.shops}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Card cardInfo={item} />}
        ListFooterComponent={
          <PrimaryButton
            onPress={() =>
              navigation.navigate("AddLocationScreen", { dispatch })
            }
            text="Add Location"
          />
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerView: {
    height: 240,
    width: "100%",
  },
});
