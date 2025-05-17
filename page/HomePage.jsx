import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { HomeTabs } from "./HomeTabs";
import AboutScreen from "./AboutScreen";
import PdfViewer from "./PdfViewer";
import { APP_COLORS } from "../constants";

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
        options={{
          headerShown: true,
          title: "PDF Viewer",
          headerStyle: {
            backgroundColor: APP_COLORS.darkGreen,
          },
          headerTintColor: "white",
        }}
      />
    </Stack.Navigator>
  );
}
