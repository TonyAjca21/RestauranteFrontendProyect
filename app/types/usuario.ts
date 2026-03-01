export interface IUser {
  idUsuario: number;
  nombreUsuario: string;
  rol_id: number;
  Estado_id: number;
}

export class User implements IUser {
  idUsuario: number;
  nombreUsuario: string;
  rol_id: number;
  Estado_id: number;

  constructor({ idUsuario, nombreUsuario, rol_id, Estado_id }: IUser) {
    this.idUsuario = idUsuario;
    this.nombreUsuario = nombreUsuario;
    this.rol_id = rol_id;
    this.Estado_id = Estado_id;
  }
}

export interface LoginResponse {
  usuario: {
    idUsuario: number;
    nombreUsuario: string;
    rol_id: number;
    Estado_id: number;
  };
  token: string;
}


export interface ILoginBody {
  nombreUsuario: string;
  password: string;
}

export interface IUserResponse {
  idUsuario: number;
  nombreUsuario: string;
  rol_id: number;
  Estado_id: number;
}

export interface ILoginResponse {
  usuario: IUserResponse;
  token: string;
}