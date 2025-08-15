export type MainParamList = {
  AppNavigator: undefined;
  AuthenticationNavigator: undefined;
};

export type AuthenticationParamList = {
  LoginScreen: undefined;
  RegisterScreen: undefined;
  GetPasswordScreen: undefined;
  ChangePasswordScreen: undefined;
  CodePasswordScreen: undefined
};

export type AppParamList = {
  HomeNavigator: undefined;
  ProfileNavigator: undefined;
  NotificationScreen: undefined;
  TabsNavigator: undefined,
  MyCardsNavigator: undefined
};
export type ProfileParamList = {
  PerfilScreen: undefined;
  SetProfileScreen: undefined;
};

export type HomeParamList = {
  ProtectedScreen: undefined;
  CardDetailsScreen: {
    cardId : number | string;
    code:string | number
    acountAdress: string | number
    id:number | string
    entityName: string;
    accountBalance: number;
    expiratedAt: string
    holderName: string
    barCode: string, 
  };
  MyCardsScreen: undefined;
  SettingsScreen: {expiratedAt: string ,entityName: string; code:string | number} ;

  PayScreen: {
    code:string | number
    entityName: string;
    holderName: string
    barCode: string, 
  };

  TransferScreen: {cardId:number | string, entityName?:string, adress?:string ,code: string | number};

  RecieveScreen: {cardId:number | string,entityName?: string;
    accountBalance?: number; code:string | number
  };
  FormToTransferScreen: {source?:string | number, target?:string | number |undefined}
 
  DetailsOperations: {idOpe:number | string, typeOpe:string, accountOpe:string | number, entity:string
     descriptionOpe:string,amountOpe:number,blocked:any, dateOpe:string}

  RequestCardScreen: undefined;
  ScannerScreen: {source:string |number}
  
  ScanToPay: {code: string | number};


  FormToPayScreen: {  amount: number |any
    source: string | any
    codeCurrency: string | any
    cardNumberTarget: number | string,
    entityTarget: string | any
    reference: number | string | any
    sucessUR: string | any
    failURL?: string | any
  },
};

export type CardsParamsist = {
  MyCardsScreen: undefined;
  CardDetailsScreen: {
    cardId : number | string;
    code:string | number
    acountAdress: string | number
    id:number | string
    entityName: string;
    accountBalance: number;
    expiratedAt: string
    holderName: string
    barCode: string, 
  };

  SettingsScreen: {expiratedAt: string ,entityName: string; code:string | number} ;

  PayScreen: {
    code:string | number
    entityName: string;
    holderName: string
    barCode: string, 
  };

  TransferScreen: {cardId:number | string, entityName?:string, adress?:string ,code: string | number};

  RecieveScreen: {cardId:number | string,entityName?: string;
    accountBalance?: number; code:string | number
  };
  FormToTransferScreen: {source?:string | number, target?:string | number |undefined}
 
  DetailsOperations: {idOpe:number | string, typeOpe:string, accountOpe:string | number, entity:string
     descriptionOpe:string,amountOpe:number,blocked:any, dateOpe:string}

     RequestAccountScreen: undefined;   
     SuccessRequestAccount: undefined;
  RequestCardScreen: undefined;
  ScannerScreen: {source:string |number}
  
  ScanToPay: {code: string | number};


  FormToPayScreen: {  amount: number |any
    source: string | any
    codeCurrency: string | any
    cardNumberTarget: number | string,
    entityTarget: string | any
    reference: number | string | any
    sucessUR: string | any
    failURL?: string | any
  },
};