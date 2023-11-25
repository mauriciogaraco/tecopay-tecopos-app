import { User } from "../../services/Interfaces";

export interface Operations{

  id: string,
   operation: "credit" | "debit",
  description : string,
  amount: number,
  createdAt: string,
  account: {
    id: number,
    name: string,
    code: string
}
}
export interface DataOfOperations {
  currentPage: number;
  items: Operations[];
}
export interface Card {

  address:string,
  minAmountWithoutConfirmation:number;
  expiratedAt: string,
  color : string 
  id:string
  holderId?:string
  issueEntity?: string
  logo:any

}
export interface DataOfCard {
  currentPage: number;
  items: Card[];
}




export interface LoginDataInterface {
  user: User;
}

export interface LoginArgs {
  email: string;
  password: string;
}
export interface RegisterArgs {
  email: string;
  password: string;
  displayName: string;
  username:string
}
export interface PostCardArgs {
  holderName: string,
  observations: string,
  priority: 'NORMAL' | "EXPRESS"
}
export interface TransferArgs {
  senderAccountId:string | number,
  receiverAccountId:string | number,
  amount:string | number
 
}


