

export interface User {
  email:string
  id: string
  username:string
  displayName: string,
    avatar: null | any
}


export interface AuthToken {
  token: string;
  refresh_token: string;
}
export interface ResponseTokenRegister{
  user: User
jwt: AuthToken,

}

export interface PublicConfigs {
  key:
    | "is_maintenance_management"
    | "management_min_version_ios"
    | "management_min_version_android"
    | "management_url_google_play"
    | "management_url_app_store";
  value: string;
}

export interface Image {
  id: number;
  src: string;
  thumbnail: string;
  blurHash: string;
}





export interface UserReduced {
  id: number;
  displayName: string;
  username: string;
  email: string;
  avatar: Image;
}




