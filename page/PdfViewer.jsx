import { WebView } from "react-native-webview";
import { View, ActivityIndicator, TouchableOpacity, Text } from "react-native";
import { APP_COLORS } from "../constants";
import { ScaledSheet} from "react-native-size-matters";
import { useNavigation } from "@react-navigation/native";

export default function PdfViewer({ route }) {
  const navigation = useNavigation();
  const { url } = route.params;
  const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(
    url
  )}`;

  return (
    <View style={{ flex: 1 }}>
      {/* <View style={s.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={s.backBtn}>
          <Text style={s.backBtnText}>← Retour</Text>
        </TouchableOpacity>
      </View> */}
      <WebView
        source={{ uri: viewerUrl }}
        style={{ flex: 1 }}
        startInLoadingState
        // renderLoading={() => (
        //   <View style={s.loadingContainer}>
        //     <ActivityIndicator size="large" color={APP_COLORS.primaryRed}/>
        //   </View>
        // )}
      />
    </View>
  );
}

const s = ScaledSheet.create({
  topBar: {
    height: "50@vs",
    backgroundColor: APP_COLORS.darkGreen,
    justifyContent: "center",
    paddingHorizontal: "10@ms",
  },
  backBtn: {
    width: "80@ms",
  },
  backBtnText: {
    color: APP_COLORS.white,
    fontSize: "16@ms",
    fontWeight: "bold",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: APP_COLORS.grayText,
  },
});
