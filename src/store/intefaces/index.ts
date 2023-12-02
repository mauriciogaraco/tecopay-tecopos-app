import { User } from "../../services/Interfaces";

export interface Operations {
  id: string;
  operation: "CREDIT" | "DEBIT";
  description: string;
  amount: number;
  createdAt: string;
  accountAddress: string | number;
}
export interface DataOfOperations {
  currentPage: number;
  items: Operations[];
}
export interface Card {
  address: string;
  minAmountWithoutConfirmation: number;
  expiratedAt: string;
  color: string;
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

<<<<<<< HEAD

=======
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752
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
<<<<<<< HEAD
  username:string;
  passwordConfirm:string;
=======
  username: string;
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752
}
export interface PostCardArgs {
  holderName: string;
  observations: string;
  priority: "NORMAL" | "EXPRESS";
}
export interface TransferArgs {
<<<<<<< HEAD
  source:string | number,
  target:string | number,
  amount:string | number
=======
  source: string | number;
  target: string | number;
  amount: string | number;
>>>>>>> 8d05db1edd246f9fbc90aecf019dbf5473fcd752
}

export interface InitialDataInterface {
  user: User;
}
