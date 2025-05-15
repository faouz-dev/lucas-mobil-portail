import {
  ScrollView,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Linking,
  Platform,
  PermissionsAndroid,
} from "react-native";
import { Txt } from "../components/Txt";
import Dialog from "react-native-dialog";
import { useContext, useEffect, useState } from "react";
import { moderateScale, verticalScale, scale } from "react-native-size-matters";
import { SessionContext } from "../components/SessionContext";
import { getDocs } from "../utils/lucasFetchManager";
import { useNavigation } from "@react-navigation/native";

// Image import
import courseSheduleImage from "../assets/cours_shedule.png";
import exemNotifcationImage from "../assets/exam_notification.jpg";
import absenceImage from "../assets/absence.jpg";
import tutitionAcountImage from "../assets/tuititionAcountStatement.jpg";
import transcriptImage from "../assets/transcript.jpg";
import studentProgramImage from "../assets/student_program.jpg";
import download_icon from "../assets/download.png";
import { APP_COLORS } from "../constants";

export function DocsPage() {
  return (
    <ScrollView style={s.container}>
      <DocListElement
        title="Horaires des cours"
        imageSource={courseSheduleImage}
        docType="SCH"
      />
      <DocListElement
        title="Notifications d'examens"
        imageSource={exemNotifcationImage}
        docType="EXS"
      />
      <DocListElement
        title="Absences"
        imageSource={absenceImage}
        docType="ABS"
      />
      <DocListElement
        title="Relevé de compte de scolarité"
        imageSource={tutitionAcountImage}
        docType="SOA"
      />
      <DocListElement
        title="Relevé de notes"
        imageSource={transcriptImage}
        docType="GRD"
      />
      <DocListElement
        title="Programme Étudiant"
        imageSource={studentProgramImage}
        docType="PRG"
      />
    </ScrollView>
  );
}

function DocListElement({
  imageSource = null,
  title = "test",
  docType = null,
}) {
  const [items, setitems] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [session, setsession] = useContext(SessionContext);
  const navigate = useNavigation();

  // const updateItemState = async (index, state) => {
  //   setitems((prev) => {
  //     let newItems = [...prev];
  //     newItems[index].state = state;
  //     return newItems;
  //   });
  // };

  async function openDocModal() {
    setModalVisible(true);

    //Recupearations des informations
    try {
      if (items !== null) return;
      const docs = await getDocs(session, docType);
      setitems(docs.docs);
    } catch (error) {
      // console.log(error);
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
  }

  return (
    <>
      <TouchableOpacity style={s.docListCard} onPress={openDocModal}>
        <Image source={imageSource} resizeMode="cover" style={s.cardImage} />
        <View style={s.textContainer}>
          <Txt style={s.title}>{title}</Txt>
        </View>
      </TouchableOpacity>
      <Dialog.Container
        visible={modalVisible}
        headerStyle={s.dialogHeader}
        containerStyle={s.dialogContainer}
      >
        <Dialog.Title style={s.dialogTitle}>{title}</Dialog.Title>
        <View style={s.dialogBody}>
          {items == null ? (
            <ActivityIndicator size="large" color={APP_COLORS.lightGreen} />
          ) : items.length == 0 ? (
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                marginTop: 10,
              }}
            >
              <Txt style={{ fontStyle: "italic", fontWeight: "normal" }}>
                Aucune donnée trouvée
              </Txt>
            </View>
          ) : (
            items.map((item, i) => (
              <DownloadableDocElement doc={{ ...item }} key={i} onDownlaodBtnClick={()=> {
                setModalVisible(false)
                return navigate.navigate("pdfViewer",{url : item.link})
              }}/>
            ))
          )}
        </View>
        <Dialog.Button
          label="Fermer"
          bold={true}
          onPress={() => {
            setModalVisible(false);
          }}
        />
      </Dialog.Container>
    </>
  );
}

function DownloadableDocElement({ doc, onDownlaodBtnClick}) {

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 10,
      }}
    >
      <Text style={s.downlaodDocTxt} numberOfLines={1} ellipsizeMode="tail">
        {doc.name}
      </Text>
      <TouchableOpacity onPress={onDownlaodBtnClick}>
        <Image
          source={download_icon}
          style={{ width: moderateScale(30), height: verticalScale(30) }}
        />
      </TouchableOpacity>
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: "#f5f5f5",
    paddingTop: verticalScale(30),
    paddingHorizontal: moderateScale(10),
  },
  docListCard: {
    borderRadius: moderateScale(12),
    backgroundColor: APP_COLORS.white,
    flexDirection: "row",
    marginBottom: verticalScale(12),
    height: verticalScale(80),
    overflow: "hidden",
    borderWidth: moderateScale(2),
    borderColor: APP_COLORS.darkGreen,
    // elevation: 2,
    // shadowColor: "#000",
    // shadowOffset: {
    //   width: 0,
    //   height: verticalScale(1),
    // },
    // shadowOpacity: 0.1,
    // shadowRadius: moderateScale(3),
  },
  cardImage: {
    width: moderateScale(80),
    height: "100%",
  },
  textContainer: {
    padding: moderateScale(12),
    justifyContent: "center",
    flex: 1,
  },
  title: {
    fontSize: moderateScale(20),
    fontWeight: "600",
    color: APP_COLORS.darkGreen,
    marginBottom: verticalScale(4),
  },
  dialogContainer: {
    borderRadius: moderateScale(20),
    margin: 0,
    padding: 0,
    width: "100%",
    backgroundColor: "red",
  },
  dialogHeader: {
    // Uncomment and scale if needed:
    // backgroundColor: "#1E88E5",
    // paddingVertical: verticalScale(15),
    // margin: 0,
    // justifyContent: "center",
    // alignItems: "center",
    // borderTopLeftRadius: moderateScale(20),
    // borderTopRightRadius: moderateScale(20),
  },
  dialogTitle: {
    color: APP_COLORS.primaryRed,
    fontSize: moderateScale(18),
    fontWeight: "bold",
    padding: 0,
    margin: 0,
  },
  dialogBody: {
    padding: moderateScale(10),
    paddingTop: verticalScale(15),
  },
  downlaodDocTxt: {
    fontWeight: "500",
    color: APP_COLORS.blackText,
    fontSize: moderateScale(18),
    paddingRight: moderateScale(10),
  },
});
