import { useState } from "react";
import { TabView, SceneMap, TabBarItem, TabBar } from "react-native-tab-view";
import { UserAndNotifArea } from "./UserAndNotifArea";
import { DocsPage } from "./DocsPage";
import { StyleSheet, useWindowDimensions } from "react-native";
import { SettingsPage } from "./SettingsPage";
import { UserInfoContext } from "../components/UserInfoContext";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { APP_COLORS } from "../constants";
import { moderateScale, ScaledSheet } from "react-native-size-matters";
import Icon from "@expo/vector-icons/Ionicons";

const routes = [
  {
    key: "dashboard",
    title: "Dashboard",
    icon: "home-outline",
  },
  {
    key: "docs",
    title: "Docs",
    icon: "document-text-outline",
  },
  {
    key: "settings",
    title: "Settings",
    icon: "settings",
  },
];

const renderScene = SceneMap({
  dashboard: UserAndNotifArea,
  docs: DocsPage,
  settings: SettingsPage,
});

const renderTabBar = (props) => (
  <TabBar
    {...props}
    style={s.tabBar}
    inactiveColor={APP_COLORS.blackText}
    activeColor={APP_COLORS.primaryRed}
    renderIndicator={() => null}
    renderTabBarItem={renderTabBarItem}
  />
);

const renderTabBarItem = ({ key, ...props }) => (
  <TabBarItem {...props} key={key} labelStyle={s.tabBarLabel} icon={icon} />
);

const icon = (props) => {
  return <Icon {...props} name={props.route.icon} size={moderateScale(24)} />;
};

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
            renderTabBar={renderTabBar}
          />
        </SafeAreaView>
      </SafeAreaProvider>
    </UserInfoContext.Provider>
  );
}

const s = ScaledSheet.create({
  areaView: {
    flex: 1,
    backgroundColor: APP_COLORS.white,
  },
  tabBar: {
    backgroundColor: APP_COLORS.white,
    paddingTop: "5@vs",
    borderTopColor: APP_COLORS.primaryRed,
    borderTopWidth: "2.5@ms",
  },
  tabBarLabel: {
    fontSize: "12@ms",
  },
});
