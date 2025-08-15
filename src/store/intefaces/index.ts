import { User } from "../../services/Interfaces";

export interface Operations {
  id: string;
  operation: "CREDIT" | "DEBIT";
  description: string;
  amount: number;
  createdAt: string;
  accountAddress: any;
  blocked:any,
}
export interface DataOfOperations {
  currentPage: number;
  items: Operations[];
}
export interface EditPinArg {
  address: string | number,
  newSecurityPin: number | string,
  confirmPin: number | string,
}
export interface EditMinAmount {
  address: string | number,
  securityPin: number | string,
  newMinAmount: number | string,
}

export interface Card {
  address: string;
  minAmountWithoutConfirmation: number;
  expiratedAt: string;
  //color: string;
  barCode: string,
  holderName: string,
  id: string;
  holderId?: string;
  issueEntity?: string;
  logo: any;
  account: {
    name: null;
    address: string;
    amount: number;
    currency: string;
  };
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

  passwordConfirm:string;
  username: string;
}
export interface PostCardArgs {
  holderName: string;
  observations: string;
  priority: "NORMAL" | "EXPRESS";
  accountId: string | number;
}

export interface TransferArgs {
  source:string | number | any,
  target:string | number,
  amount:string | number
}
export interface PayQrArgs {
  source:string | number,
  target:string | number,
  amount:string | number,
  description: string | number,
}

export interface InitialDataInterface {
  user: User;
}
