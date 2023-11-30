export type MainParamList = {
  AppNavigator: undefined;
  AuthenticationNavigator: undefined;
};

export type AuthenticationParamList = {
  LoginScreen: undefined;
  RegisterScreen: undefined;
};

export type AppParamList = {
  HomeNavigator: undefined;
  ProfileNavigator: undefined;
  NotificationScreen: undefined;
};
export type ProfileParamList = {
  PerfilScreen: undefined;
};

export type HomeParamList = {
  ProtectedScreen: undefined;
  CardDetailsScreen: {
    cardId : number;
    code:string | number
    acountAdress: string | number
    id:number
    entityName: string;
    accountBalance: number;
    expiratedAt: string 
  };
  SettingsScreen: {expiratedAt: string ,entityName: string;} ;
  PayScreen: undefined;

  TransferScreen: {cardId:number, entityName?:string, adress?:string ,code: string | number};

  RecieveScreen: {cardId:number,entityName?: string;
    accountBalance?: number; code:string | number
  };
  FormToTransferScreen: {source?:string | number, target?:string | number |undefined}


  RequestCardScreen: undefined;
  ScannerScreen: {source:string |number}
};
