import { PermissionsAndroid, Platform } from "react-native";

export function requestStoragePermission() {
  if (Platform.OS === "ios") {
    //TODO iOS permissions
  } else {
    //TODO Android permissions
    return new Promise((resolve, reject) => {
      //Check if has permission
      PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE
      ).then((granted) => {
        if (granted) return resolve(true);

        //ask for the permission
        PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ]).then((granted) => {
          if (
            granted[PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE] ===
            PermissionsAndroid.RESULTS.GRANTED
          ) {
            resolve(true);
          } else {
            reject(false);
          }
        });
      });
    });
  }
}
