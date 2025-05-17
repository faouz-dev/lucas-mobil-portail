import { TouchableOpacity, View, Text, StyleSheet, Image } from "react-native";
import avatarImage from "../assets/avatar.png";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useContext, useEffect } from "react";
import { SessionContext } from "../components/SessionContext";
import { useNavigation } from "@react-navigation/native";
import { UserInfoContext } from "../components/UserInfoContext";
import { scale, verticalScale, moderateScale, ScaledSheet } from 'react-native-size-matters';
import { APP_COLORS } from "../constants";

export function SettingsPage() {
  const [session, setsession] = useContext(SessionContext);
  const [username, setusername] = useContext(UserInfoContext);
  const navigator = useNavigation();

  return (
    <View style={styles.container}>
      <View style={{ alignItems: "center", marginBottom: 30 }}>
        <Image source={avatarImage} style={{ width: moderateScale(230), height: moderateScale(230) }} />
        <Text style={{ marginTop: moderateScale(18), fontSize: moderateScale(18), color: APP_COLORS.darkGreen }}>{username}</Text>
      </View>
      {/* Carte des options */}
      <View style={styles.optionsCard}>
        <TouchableOpacity
          style={styles.optionButton}
          onPress={() => {
            navigator.navigate("About");
          }}
        >
          <Text style={styles.optionText}>ℹ️ À propos</Text>
        </TouchableOpacity>

        <View style={styles.separator} />

        <TouchableOpacity
          style={[styles.optionButton, styles.logoutButton]}
          onPress={async () => {
            await Promise.all([
              AsyncStorage.removeItem("user"),
              AsyncStorage.removeItem("pass"),
            ]);
            setsession(null);
          }}
        >
          <Text style={[styles.optionText, styles.logoutText]}>
            🚪 Déconnexion
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    backgroundColor: APP_COLORS.white,
    justifyContent: "center",
    padding: "20@ms",
  },
  optionsCard: {
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    shadowColor: "#000",
    shadowOffset: { 
      width: 0, 
      height: verticalScale(3) 
    },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(6),
    elevation: moderateScale(3),
  },
  optionButton: {
    paddingVertical: verticalScale(18),
  },
  optionText: {
    fontSize: moderateScale(16),
    color: "#333",
  },
  logoutButton: {
    marginTop: verticalScale(4),
  },
  logoutText: {
    color: "#e53935",
    fontSize: moderateScale(16), // Ajouté pour consistance
  },
  separator: {
    height: verticalScale(1),
    backgroundColor: "#f0f0f0",
    marginHorizontal: moderateScale(-13),
  },
});
