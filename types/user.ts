export interface User {
  id?: number;
  email: string;
  password: string;
  name: string;
  user_type_ids: Array<number>;
  active: boolean;
  confirmed_email: boolean;
}

export interface UserType {
  name: string;
  permissions_ids: Array<Permission>;
}

interface Permission {
  id: 13;
  en_name?: string;
  en_description?: string;
  ar_description?: string;
  ar_name?: string;
  code?: string;
}
