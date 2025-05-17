import {
  ActivityIndicator,
  Alert,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Txt } from "../components/Txt";
import { useContext, useState } from "react";
import Dialog from "react-native-dialog";
import { getASession } from "../utils/lucasFetchManager";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SessionContext } from "../components/SessionContext";
import { moderateScale, verticalScale, scale } from 'react-native-size-matters';
import { APP_COLORS } from "../constants";

export function LoginPage() {
  const [numEtud, setnumEtud] = useState("");
  const [passEtud, setpassEtud] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [buttonEnabled, setbuttonEnabled] = useState(true);
  const [session, setSession] = useContext(SessionContext);

  async function startConnection() {
    if (numEtud.trim() === "" || passEtud.trim() === "") {
      return Alert.alert("Erreur", "Veuillez remplir tous les champs", [
        {
          text: "OK",
          style: "cancel",
        },
      ]);
    }
    setModalVisible(true);
    setbuttonEnabled(false);

    try {
      const sessiondata = await getASession(numEtud, passEtud);
      // console.log(sessiondata);

      await Promise.all([
        AsyncStorage.setItem("user", numEtud),
        AsyncStorage.setItem("pass", passEtud),
      ]);
      setSession(sessiondata.session);
    } catch (err) {
      // console.log(err);
      Alert.alert("Erreur", "Veuillez a vérifier vos identifiants", [
        {
          text: "OK",
          style: "cancel",
        },
      ]);
    } finally {
      setModalVisible(false);
      setbuttonEnabled(true);
    }
  }

  return (
    <>
      <View style={s.container}>
        <View style={s.form}>
          <View>
            <Txt style={s.label}>Se connecter</Txt>
          </View>
          <View>
            <TextInput
              placeholder="Numero Etudiant"
              style={s.input}
              keyboardType="numeric"
              onChangeText={setnumEtud}
              autoCapitalize="none"
              autoCorrect={false}
            ></TextInput>
          </View>
          <View>
            <TextInput
              placeholder="Mot de passe"
              style={s.input}
              secureTextEntry={true}
              onChangeText={setpassEtud}
              autoCapitalize="none"
              autoCorrect={false}
            ></TextInput>
          </View>
          <View style={s.butonview}>
            <TouchableOpacity
              style={s.sendButton}
              onPress={() => {
                startConnection();
              }}
              disabled={!buttonEnabled}
            >
              <Txt style={{ color: "white" }}>Confirmer</Txt>
            </TouchableOpacity>
          </View>
        </View>
      </View>
      <Dialog.Container visible={modalVisible}>
        <View
          style={{
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "row",
          }}
        >
          <ActivityIndicator size={"large"}></ActivityIndicator>
          <Txt>En cours de connection</Txt>
        </View>
      </Dialog.Container>
    </>
  );
}


const s = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f5f5f5",
  },
  form: {
    paddingVertical: verticalScale(30),
    paddingHorizontal: moderateScale(30),
    backgroundColor: APP_COLORS.white,
    borderRadius: moderateScale(20),
    width: "85%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: verticalScale(2),
    },
    shadowOpacity: 0.25,
    shadowRadius: moderateScale(3.84),
    elevation: 5,
  },
  label: {
    fontSize: moderateScale(28),
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: verticalScale(30),
    color: APP_COLORS.darkGreen,
  },
  input: {
    height: verticalScale(50),
    marginVertical: verticalScale(7),
    borderWidth: 1,
    borderRadius: moderateScale(10),
    padding: moderateScale(15),
    borderColor: "#e0e0e0",
    width: "100%",
    fontSize: moderateScale(16),
    backgroundColor: "#fafafa",
  },
  butonview: {
    alignItems: "center",
    marginTop: verticalScale(20),
  },
  sendButton: {
    backgroundColor: APP_COLORS.lightGreen,
    paddingVertical: verticalScale(15),
    paddingHorizontal: moderateScale(30),
    borderRadius: moderateScale(10),
    width: "100%",
    alignItems: "center",
    shadowColor: APP_COLORS.darkGreen,
    shadowOffset: {
      width: 0,
      height: verticalScale(2),
    },
    shadowOpacity: 0.4,
    shadowRadius: moderateScale(3),
    elevation: 5,
  },
});
