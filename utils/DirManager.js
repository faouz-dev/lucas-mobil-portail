import * as FileSystem from "expo-file-system";

export default class DirManager {
  static #myappDir = "lucas_mobile_portail";
  static #myappDirPath = FileSystem.documentDirectory + this.#myappDir;

  static async getFileIfExist(filname) {
    if (!(await FileSystem.getInfoAsync(this.#myappDirPath).exists)) {
      await FileSystem.makeDirectoryAsync(this.#myappDirPath, {
        intermediates: true,
      });
    }
    const fileInfo = await FileSystem.getInfoAsync(
      this.#myappDirPath + "/" + filname
    );
    return fileInfo.exists && !fileInfo.isDirectory ? fileInfo.uri : null;
  }

  static get downlaoadDir() {
    return this.#myappDirPath;
  }
}
