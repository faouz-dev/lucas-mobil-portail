import { Alert, ScrollView, StyleSheet, View, Image, Text } from "react-native";
import { Txt } from "../components/Txt";
import { SessionContext } from "../components/SessionContext";
import { useContext, useState, useEffect } from "react";
import { getUserInformation } from "../utils/lucasFetchManager";
import { UserInfoContext } from "../components/UserInfoContext";
import { scale, verticalScale, moderateScale } from "react-native-size-matters";
import { APP_COLORS } from "../constants";

import inAppLogo from "../assets/inAppLogo.png";

const fakeuser = {
  name: "John Doe",
  faculty: "Faculté des sciences",
  type: "Sience de la vie",
  notifs: [
    "Notification 1",
    "Notification 2",
    "Notification 3",
    "Notification 4",
  ],
};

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
          },
        ]
      );
    }
  }, []);

  return (
    <ScrollView style={s.container}>
      {/* Lucas LOGO AND TITLE */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Image source={inAppLogo} style={s.lucasLogo} resizeMode="contain" />
        <Text
          style={{
            marginLeft: scale(10),
            fontSize: moderateScale(20),
            fontWeight: "bold",
            flexShrink: 1,
          }}
        >
          LUCAS UNIVERSITY COLLEGE
        </Text>
      </View>

      {/* Carte de profil - Skeleton ou données réelles */}
      <View style={s.infoContainer}>
        {loadedData == null ? (
          <LoadingUserInfo />
        ) : (
          <>
            <Text children={loadedData.name} style={s.name_txt} />
            <Text children={loadedData.faculty} style={s.fac_txt} />
            <Text children={loadedData.type} style={s.type_txt} />
          </>
        )}
      </View>

      {/* Split line */}
      <View style={s.splitLine} />

      {/* Zone de notifications - Skeleton ou données réelles */}
      <View style={s.notification_area}>
        <Txt style={s.sectionTitle}>NOTIFICATIONS :</Txt>

        <View style={s.notificationsContainer}>
          {loadedData == null ? (
            <>
              <NotificationSkeleton />
              <NotificationSkeleton />
              <NotificationSkeleton />
              <NotificationSkeleton isLatest={true} />
            </>
          ) : loadedData.notifs.length == 0 ? (
            <NoNotif />
          ) : (
            [...loadedData.notifs].map((notif, i) => (
              <Notif
                text={notif}
                key={i}
                isLast={i == loadedData.notifs.length - 1}
              />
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
        style={[s.skeletonLine, { width: "60%", height: moderateScale(28)}, s.name_txt]}
      />
      <View
        style={[s.skeletonLine, { width: "80%", height: moderateScale(20)}, s.fac_txt]}
      />
      <View style={[s.skeletonLine, { width: "80%", height: moderateScale(18)}]} />
    </>
  );
}

// Composant Skeleton pour les notifications
function NotificationSkeleton({ isLatest }) {
  return (
    <View style={[s.notificationCard, isLatest && { borderBottomWidth: 0 }]}>
      <View style={s.skeletonDot} />
      <View style={[s.skeletonLine, { flex: 1, height: 17 }]} />
    </View>
  );
}

// Composant Notif original
function Notif({ text, isLast }) {
  return (
    <View style={[s.notificationCard, isLast && { borderBottomWidth: 0 }]}>
      <View style={s.notificationDot} />
      <Txt style={s.notificationText}>{text}</Txt>
    </View>
  );
}

function NoNotif() {
  return (
    <View style={s.noNotifBox}>
      <Text style={s.noNotifText}>Aucune notification</Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#f5f7fa",
    paddingHorizontal: scale(20),
    paddingTop: verticalScale(30),
  },
  splitLine: {
    height: 2,
    backgroundColor: APP_COLORS.primaryRed,
  },
  infoContainer: {
    borderRadius: moderateScale(16),
    paddingVertical: moderateScale(24),
  },
  // Textes agrandis
  lucasLogo: {
    height: moderateScale(70),
    width: moderateScale(70),
  },
  name_txt: {
    color: APP_COLORS.darkGreen,
    fontSize: moderateScale(28), // Augmenté de 24 à 28
    fontWeight: "bold",
    marginBottom: verticalScale(5),
  },
  fac_txt: {
    color: APP_COLORS.darkGreen,
    fontSize: moderateScale(20), // Augmenté de 16 à 20
    fontWeight: "600",
    marginBottom: verticalScale(3),
    textTransform: "capitalize",
  },
  type_txt: {
    color: APP_COLORS.grayText,
    fontSize: moderateScale(18), // Augmenté de 16 à 20
    fontWeight: "600",
    textTransform: "capitalize",
  },
  notification_area: {
    marginTop: verticalScale(30),
  },
  sectionTitle: {
    fontSize: moderateScale(22), // Augmenté de 18 à 22
    fontWeight: "bold",
    color: APP_COLORS.blackText,
    marginBottom: verticalScale(18),
    paddingLeft: moderateScale(8),
    letterSpacing: moderateScale(0.5),
  },
  notificationsContainer: {
    backgroundColor: APP_COLORS.notificationBackground,
    borderRadius: moderateScale(10),
    paddingHorizontal: moderateScale(16),
    borderColor: APP_COLORS.notificationBorder,
    borderWidth: moderateScale(2),
    // shadowColor: "#000",
    // shadowOffset: { width: 0, height: verticalScale(2) },
    // shadowOpacity: 0.05,
    // shadowRadius: moderateScale(6),
    // elevation: 2,
  },
  notificationCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(16),
    borderBottomWidth: moderateScale(2),
    borderBottomColor: APP_COLORS.notificationBorder,
  },
  notificationDot: {
    width: moderateScale(10),
    height: moderateScale(10),
    borderRadius: moderateScale(5),
    backgroundColor: APP_COLORS.primaryRed,
    marginRight: moderateScale(12),
  },
  notificationText: {
    flex: 1,
    fontSize: moderateScale(17),
    color: "#444",
    lineHeight: moderateScale(24),
  },
  noNotifBox: {
    padding: moderateScale(20),
    alignItems: 'center',
  },
  noNotifText: {
    color: '#FF9800',
    fontSize: moderateScale(14),
    fontStyle: 'italic',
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
