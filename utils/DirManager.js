import * as FileSystem from "expo-file-system";

export class DirManager {
  static #myappDir = "lucas_mobile_portail";
  static #myappDirPath = FileSystem.documentDirectory + this.#myappDir;

  static async getFileIfExist(filname) {
    const fileInfo = await FileSystem.getInfoAsync(
      this.#myappDirPath + "/" + filname
    );
    return fileInfo.exists && !fileInfo.isDirectory ? fileInfo.uri : null;
  }
}
