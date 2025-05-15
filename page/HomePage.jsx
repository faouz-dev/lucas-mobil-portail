import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeTabs } from "./HomeTabs";
import AboutScreen from "./AboutScreen";
import PdfViewer from "./PdfViewer";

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
      <Stack.Screen
        name="pdfViewer"
        component={PdfViewer}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
