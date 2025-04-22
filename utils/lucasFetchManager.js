import axios from "axios";
import { API_URI } from "../constants";

export async function getASession(user, pass) {
  try {
    const result = await axios({
      method: "post",
      url: `${API_URI}/auth`,
      data: {
        user: user,
        pass: pass,
      },
      responseType: "json",
    });

    const { data } = result;

    if (!data.status) {
      throw new Error(data.message);
    }

    return data;
  } catch (error) {
    throw error;
  }
}

export async function getUserInformation(session) {
  // console.log(session)
  try {
    const result = await axios({
      method: "GET",
      url: API_URI + "/dashboard?session=" + session,
      responseType: "json",
    });

    const { data } = result;

    if (!data.status) {
      throw new Error(data.message);
    }
    return data;
  } catch (err) {
    throw err;
  }
}

export async function getDocs(session, type) {
  try {
    const response = await axios({
      method: "GET",
      url: API_URI + "/docs?session=" + session + "&type=" + type,
    });

    const { data } = response;

    if (!data.status) {
      throw new Error(data.message);
    }

    return data;
  } catch (err) {
    throw err;
  }
}
