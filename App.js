import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LoginPage } from "./page/LoginPage";
import { getASession } from "./utils/lucasFetchManager";
import { HomePage } from "./page/HomePage";
import { LoadingSpinner } from "./components/LoadingSpinner";
import { SessionContext } from "./components/SessionContext";
import { StatusBar, View } from "react-native";
import { APP_COLORS } from "./constants";
import { ScaledSheet } from "react-native-size-matters";

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [session, setsession] = useState(
    "ASP.NET_SessionId=suaxbqoxfvoootia3mnvi1cn"
  );

  useEffect(() => {
    // getUserSession();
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
    <View style={s.container}>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer>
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
    </View>
  );
}

const s = ScaledSheet.create({
  container: {
    backgroundColor: APP_COLORS.white,
    flex: 1,
  },
});
