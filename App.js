import {
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginPage } from "./page/LoginPage";
import { getASession } from "./utils/lucasFetchManager";
import { HomePage } from "./page/HomePage";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { SessionContext } from "./components/SessionContext";
import {scale,verticalScale,moderateScale} from "react-native-size-matters"

const Stack = createNativeStackNavigator();
const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: "transparent",
  },
};

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [session, setsession] = useState(null);

  useEffect(() => {
    getUserSession();
  }, []);

  async function getUserSession() {
    const [user, pass] = await Promise.all([
      AsyncStorage.getItem("user"),
      AsyncStorage.getItem("pass"),
    ]);
    // console.log([user, pass]);
    try {
      if (!user || !pass) {
        throw new Error("No user or pass");
      }
      let connectionInfo = await getASession(user, pass);
      setsession(connectionInfo.session);
    } catch (er) {
      // console.log(er);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <NavigationContainer theme={navTheme}>
      {isLoading ? (
        <LoadingSpinner size="large" />
      ) : (
        <SessionContext.Provider value={[session, setsession]}>
          <Stack.Navigator>
            {session ? (
              <Stack.Screen
                name="Home"
                component={HomePage}
                options={{ headerShown: false }}
              />
            ) : (
              <Stack.Screen
                name="Login"
                options={{ headerShown: false }}
                component={LoginPage}
              />
            )}
          </Stack.Navigator>
        </SessionContext.Provider>
      )}
    </NavigationContainer>
  );
}
