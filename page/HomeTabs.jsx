import { useState } from "react";
import { TabView, SceneMap } from "react-native-tab-view";
import { UserAndNotifArea } from "./UserAndNotifArea";
import { DocsPage } from "./DocsPage";
import { StyleSheet, useWindowDimensions } from "react-native";
import { SettingsPage } from "./SettingsPage";
import { UserInfoContext } from "../components/UserInfoContext";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";

const routes = [
  {
    key: "dashboard",
    title: "Dashboard",
  },
  {
    key: "docs",
    title: "Docs",
  },
  {
    key: "settings",
    title: "Settings",
  },
];

const renderScene = SceneMap({
  dashboard: UserAndNotifArea,
  docs: DocsPage,
  settings: SettingsPage,
});

export function HomeTabs({ navigator }) {
  const [index, setIndex] = useState(0);
  const [username, setusername] = useState("Nom Prenom");
  const initialLayout = useWindowDimensions().width;

  return (
    <UserInfoContext.Provider value={[username, setusername]}>
      <SafeAreaProvider>
        <SafeAreaView style={s.areaView}>
          <TabView
            navigationState={{ index, routes }}
            renderScene={renderScene}
            onIndexChange={setIndex}
            tabBarPosition="bottom"
            initialLayout={initialLayout}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </UserInfoContext.Provider>
  );
}

const s = StyleSheet.create({
  areaView: {
    flex: 1,
    backgroundColor: "#f5f5f5f5",
  },
});
