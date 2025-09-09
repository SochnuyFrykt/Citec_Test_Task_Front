export interface IAddressObject {
  id: string;
  level: number;
  name: string;
  typeName: string;
}

export interface ILevels {
  [key: number]: string;
}

export interface IApiResponse {
  levels: ILevels;
  allAddressObjects: IAddressObject[];
}