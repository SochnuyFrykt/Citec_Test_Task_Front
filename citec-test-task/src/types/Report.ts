export interface IReportObject {
  id: string;
  type: string;
  name:string;
}

export interface IReportLevel {
  level: number;
  levelName: string;
  objects: IReportObject[];
}