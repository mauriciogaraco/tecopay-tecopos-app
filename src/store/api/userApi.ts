/*import axios, { AxiosRequestConfig } from "axios";
import { cards } from "../../components/utils/MyCard";
import { User } from "../../services/Interfaces";
import { setSessionTokens } from "../slices/systemSlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { store } from "../root";




const fetchUser = async (): Promise<User[]> => {

    const server = await AsyncStorage.getItem("session");


    const session = store.getState().system.sessionTokens;
    const config: AxiosRequestConfig = {
        headers: {
            Authorization: `Bearer ${session?.token}`,
            "X-app-origin": "Tecopos-Tecopay",
          },
    }
  try {
    const response = await axios.get<User[]>('https://apiwoo.tecopos.com/api/v1/identity/user',config);
   
    

    return response.data;

  } catch (error) {
  
   console.log(server)
    throw new Error('Unable to fetch cards');
  
  }
};

export {  fetchUser };
*/