import axios from "axios";
import { useAppSelector } from "../hooks";
import { SelectToken } from "../slices/systemSlice";
import { cards } from "../../components/utils/MyCard";




const token = useAppSelector(SelectToken)

const fetchCards = async () => {
 const config = {
    headers:{
        Accept: "*/*",
        "Content-Type": "application/json",
        "X-App-Origin": "Tecopos-Tecopay",
        Authorizacion:`Bearer${token?.refresh_token}`
        
    }
 }
  try {
    const response = await axios.get<cards[]>('https://apidevpay.tecopos.com/api/v1/card/all',config);
    
    return response.data;
    
  } catch (error) {
    throw new Error('Unable to fetch cards');

  }
};

export {  fetchCards };