import { Alert, BackHandler, ScrollView, StyleSheet, View } from "react-native";
import { Txt } from "../components/Txt";
import { SessionContext } from "../components/SessionContext";
import { useContext, useState, useEffect } from "react";
import { getUserInformation } from "../utils/lucasFetchManager";
import { UserInfoContext } from "../components/UserInfoContext";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";

export function UserAndNotifArea() {
  const [session, setsession] = useContext(SessionContext);
  const [username, setusername] = useContext(UserInfoContext);
  const [loadedData, setloadedData] = useState(null);

  useEffect(() => {
    // TODO : Récupérer les données de l'utilisateur et les notifications
    try {
      getUserInformation(session).then((userInfo) => {
        setloadedData({
          name: userInfo.userName,
          faculty: userInfo.userFac,
          type: userInfo.userDomaine,
          notifs: userInfo.notifications,
        });
        setusername(userInfo.userName);
      });
    } catch (error) {
      // console.log(
      //   "Erreur l'or de la recuperations des donnes d'utilisateurs",
      //   error
      // );
      Alert.alert(
        "Erreur",
        "Erreur lors de la recuperation des données. Nous vous recommandons de redemarrer l'application",
        [
          {
            text: "Fermer",
            style: "cancel",
            onPress: () => {
              BackHandler.exitApp();
            },
          },
        ]
      );
    }
  }, []);

  return (
    <ScrollView style={s.container}>
      {/* Carte de profil - Skeleton ou données réelles */}
      <View style={s.infoContainer}>
        {loadedData == null ? (
          <LoadingUserInfo />
        ) : (
          <>
            <Txt style={s.name_txt}>{loadedData.name}</Txt>
            <Txt style={s.fac_txt}>{loadedData.faculty}</Txt>
            <Txt style={s.type_txt}>{loadedData.type}</Txt>
          </>
        )}
      </View>

      {/* Zone de notifications - Skeleton ou données réelles */}
      <View style={s.notification_area}>
        <Txt style={s.sectionTitle}>NOTIFICATIONS :</Txt>

        <View style={s.notificationsContainer}>
          {loadedData == null ? (
            <>
              <NotificationSkeleton />
              <NotificationSkeleton />
              <NotificationSkeleton />
              <NotificationSkeleton />
            </>
          ) : (
            [...loadedData.notifs].map((notif, i) => (
              <Notif text={notif} key={i} />
            ))
          )}
        </View>
      </View>
    </ScrollView>
  );
}

function LoadingUserInfo() {
  return (
    <>
      <View
        style={[s.skeletonLine, { width: "60%", height: 28, marginBottom: 10 }]}
      />
      <View
        style={[s.skeletonLine, { width: "50%", height: 20, marginBottom: 6 }]}
      />
      <View style={[s.skeletonLine, { width: "70%", height: 20 }]} />
    </>
  );
}

// Composant Skeleton pour les notifications
function NotificationSkeleton() {
  return (
    <View style={s.notificationCard}>
      <View style={s.skeletonDot} />
      <View style={[s.skeletonLine, { flex: 1, height: 17 }]} />
    </View>
  );
}

// Composant Notif original
function Notif({ text }) {
  return (
    <View style={s.notificationCard}>
      <View style={s.notificationDot} />
      <Txt style={s.notificationText}>{text}</Txt>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    paddingHorizontal: moderateScale(10),
    paddingTop: verticalScale(30),
  },
  infoContainer: {
    backgroundColor: "#1E88E5",
    borderRadius: moderateScale(16),
    padding: moderateScale(24),
    marginBottom: verticalScale(24),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(4) },
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(10),
    elevation: 5,
  },
  // Textes agrandis
  name_txt: {
    color: "white",
    fontSize: moderateScale(25), // Augmenté de 24 à 28
    fontWeight: "bold",
    marginBottom: verticalScale(10),
  },
  fac_txt: {
    color: "rgba(255,255,255,0.9)",
    fontSize: moderateScale(18), // Augmenté de 16 à 20
    fontWeight: "600",
    marginBottom: verticalScale(6),
    textTransform: "capitalize",
  },
  type_txt: {
    color: "rgba(255,255,255,0.9)",
    fontSize: moderateScale(18), // Augmenté de 16 à 20
    fontWeight: "600",
    textTransform: "capitalize",
  },
  notification_area: {
    marginTop: verticalScale(50),
    marginBottom: verticalScale(30),
  },
  sectionTitle: {
    fontSize: moderateScale(22), // Augmenté de 18 à 22
    fontWeight: "bold",
    color: "#333",
    marginBottom: verticalScale(18),
    paddingLeft: moderateScale(8),
    letterSpacing: moderateScale(0.5),
  },
  notificationsContainer: {
    backgroundColor: "white",
    borderRadius: moderateScale(12),
    paddingHorizontal: moderateScale(16),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: verticalScale(2) },
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(6),
    elevation: 2,
  },
  notificationCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(16),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  notificationDot: {
    width: moderateScale(10), // Légèrement agrandi
    height: moderateScale(10), // Légèrement agrandi
    borderRadius: moderateScale(5),
    backgroundColor: "#1E88E5",
    marginRight: moderateScale(12),
  },
  notificationText: {
    flex: 1,
    fontSize: moderateScale(17), // Augmenté de 15 à 17
    color: "#444",
    lineHeight: moderateScale(24), // Augmenté pour l'espacement
  },
  skeletonLine: {
    backgroundColor: "rgba(199, 197, 199, 0.5)",
    borderRadius: moderateScale(4),
  },
  skeletonDot: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: "#e1e1e1",
    marginRight: moderateScale(12),
  },
});
