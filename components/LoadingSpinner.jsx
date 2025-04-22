import { ActivityIndicator, StyleSheet, View } from "react-native";

export function LoadingSpinner({ size }) {
  return (
    <View style={s.container}>
      <ActivityIndicator size={size}></ActivityIndicator>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
