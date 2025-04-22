import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Header, HeaderBackButton } from "@react-navigation/elements";
import { HomeTabs } from "./HomeTabs";
import AboutScreen from "./AboutScreen";

const Stack = createNativeStackNavigator();

export function HomePage({ navigator }) {
  return (
    <Stack.Navigator initialRouteName="HomeTabs">
      <Stack.Screen
        name="HomeTabs"
        component={HomeTabs}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="About"
        component={AboutScreen}
        options={{
          title: "A propos",
        }}
      />
    </Stack.Navigator>
  );
}
