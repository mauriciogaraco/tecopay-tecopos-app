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
    id:number
    entityName: string;
    accountBalance: number;
  };
  SettingsScreen: undefined;
  PayScreen: undefined;

  TransferScreen: {cardId:number, entityName?:string, adress?:string ,code: string | number};

  RecieveScreen: {cardId:number,entityName?: string;
    accountBalance?: number; code:string | number
  };
  FormToTransferScreen: {senderCardId?:string | number, recieverCardScreen?:string | number |undefined}


  RequestCardScreen: undefined;
  ScannerScreen: {senderCardId:string |number}
};
