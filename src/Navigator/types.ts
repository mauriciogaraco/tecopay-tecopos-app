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
    cardId: number;
    entityName: string;
    accountBalance: number;
  };
  SettingsScreen: undefined;
  PayScreen: undefined;
  TransferScreen: undefined;
  RecieveScreen: {cardId:number,entityName?: string;
    accountBalance?: number; adress?:string
  };
  FormToTransferScreen: undefined


  RequestCardScreen: undefined;
  ScanerScreen:undefined
};
