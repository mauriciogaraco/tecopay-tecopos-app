import axios, { AxiosResponse } from "axios";
import { Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Application from "expo-application";

import { AuthToken } from "./Interfaces";
import { api_configs } from "../config/system_config";
import { closeSession, setSessionTokens } from "../store/slices/systemSlice";

const no_authentication = ["/identity/login", "/identity/refresh-token"];

//const no_include_business = ["/administration/my-branches"];

const axiosApiInstance = axios.create();

let store: any;
export const injectStore = (_store: any) => {
  store = _store;
};

// Request interceptor for API calls
axiosApiInstance.interceptors.request.use(
  async (config: any) => {
    config.headers = {
      Accept: "*/*",
      "Content-Type": "application/json",
      "X-App-Origin": "Tecopos-Tecopay",
    };

    const session = store.getState().system.sessionTokens;
    let base_url = api_configs.BASE_URL;

    console.log("base_url", base_url);
    console.log("session (token) request interceptor", session);

    const rute =
      config.url?.split(`${base_url}${api_configs.BASE_API_URL}`)[1] ?? "";

    console.log("rute", rute);
    if (session !== null && !no_authentication.includes(rute)) {
      console.log("auth token must be added");
      console.log("session?.token", session?.token);
      config.headers = {
        ...config.headers,
        Authorization: `Bearer ${session?.token}`,
      };
    }

    return config;
  },
  (error) => {
    Promise.reject(error);
  }
);

// Response interceptor for API calls
axiosApiInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async function (error) {
    const server = await AsyncStorage.getItem("BASE_SERVER_URL");
    let base_url = api_configs.BASE_URL;

    if (server !== null) {
      base_url = server;
    }
    const originalRequest = error.config;
    console.log("error (response interceptor)", JSON.stringify(error, null, 2));
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const session = store.getState().system.sessionTokens;
      console.log("session (token)", session);
      if (session) {
        const { refresh_token }: AuthToken = session;
        try {
          await axios
            .post(
              `${base_url}${api_configs.BASE_API_URL}/identity/refresh-token`,
              { refresh_token }
            )
            .then(async (response: AxiosResponse) => {
              const new_session = {
                token: response.data.token,
                refresh_token: response.data.refresh_token,
              };

              console.log("new_session", new_session);
              store.dispatch(setSessionTokens(new_session));

              axiosApiInstance.defaults.headers.common["Authorization"] =
                "Bearer " + response.data.token;
              return axiosApiInstance(originalRequest);
            })
            // Reset all de store data when token refresh fails
            .catch(async (error) => {
              console.log("error post ===> ", JSON.stringify(error));
              store.dispatch(closeSession());
              return Promise.reject(error);
            });
        } catch (e) {
          store.dispatch(closeSession());
          return Promise.reject(e);
        }
      }
    }
    return Promise.reject(error);
  }
);

 const get = async (path: string): Promise<AxiosResponse<object>> => {
  const server = await AsyncStorage.getItem("BASE_SERVER_URL");
   let base_url = api_configs.BASE_URL;

   if (server !== null) {
     base_url = server;
   }

  const request = {
    url: `${base_url}${api_configs.BASE_API_URL}${path}`,
    method: "GET",
  };

  return axiosApiInstance.get(request.url);
 };

 const post = async (
  path: string,
   body: object
 ): Promise<AxiosResponse<object>> => {
   const server = await AsyncStorage.getItem("BASE_SERVER_URL");
let base_url = api_configs.BASE_URL;

  if (server !== null) {
    base_url = server;
  }

   const request = {
     url: `${base_url}${api_configs.BASE_API_URL}${path}`,
    method: "POST",
  };

  return axiosApiInstance.post(request.url, body);
};

 const put = async (
  path: string,
  body: object
): Promise<AxiosResponse<object>> => {
  const server = await AsyncStorage.getItem("BASE_SERVER_URL");
  let base_url = api_configs.BASE_URL;

   if (server !== null) {
     base_url = server;
  }

  const request = {
    url: `${base_url}${api_configs.BASE_API_URL}${path}`,
     method: "PUT",
   };

   return axiosApiInstance.put(request.url, body);
 };

const patch = async (
  path: string,
   body: object
 ): Promise<AxiosResponse<object>> => {
   const server = await AsyncStorage.getItem("BASE_SERVER_URL");
   let base_url = api_configs.BASE_URL;

  if (server !== null) {
    base_url = server;
  }

  const request = {
    url: `${base_url}${api_configs.BASE_API_URL}${path}`,
    method: "PATCH",
  };

  return axiosApiInstance.patch(request.url, body);
 };

 const deleteAPI = async (
   path: string,
   body?: object
 ): Promise<AxiosResponse<object>> => {
   const server = await AsyncStorage.getItem("BASE_SERVER_URL");
   let base_url = api_configs.BASE_URL;

  if (server !== null) {
     base_url = server;
   }

  const request = {
    url: `${base_url}${api_configs.BASE_API_URL}${path}`,
    method: "DELETE",
  };

 return axiosApiInstance.delete(request.url, { data: body });
 };

export default {
   get,
   post,
   put,
   patch,
   deleteAPI,
  axiosApiInstance,
};
