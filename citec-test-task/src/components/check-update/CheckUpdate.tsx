import { useEffect, useState } from "react";
import type {IFile} from "../../types/File.ts";
import type {IReportLevel} from "../../types/Report.ts";
import type {IApiResponse} from "../../types/AddressElements.ts";
import {GetUpdateDataFile, ProcessArchiveByUrl} from "../../services/api.ts";
import {Table} from "../table/Table.tsx";

export const CheckUpdate = () => {
  const [isInfoLoading, setIsInfoLoading] = useState(true);
  const [isReportProcessing, setIsReportProcessing] = useState(false);

  const [updateInfo, setUpdateInfo] = useState<IFile | null>(null);
  const [reportData, setReportData] = useState<IReportLevel[] | null>(null);

  useEffect(() => {
    const fetchFileInfo = async () => {
      setIsInfoLoading(true);
      const data = await GetUpdateDataFile();
      if (data) setUpdateInfo(data);
      setIsInfoLoading(false);
    };
    fetchFileInfo();
  }, []);

  const handleLoadReportData = async () => {
    if (!updateInfo?.garXMLDeltaURL) return;

    setIsReportProcessing(true);
    setReportData(null);
    const apiResponse: IApiResponse | undefined = await ProcessArchiveByUrl(updateInfo.garXMLDeltaURL);

    if (apiResponse) {
      const groupedObjects: Record<string, any[]> = {};

      for (const obj of apiResponse.allAddressObjects) {
        if (!groupedObjects[obj.level]) {
          groupedObjects[obj.level] = [];
        }
        groupedObjects[obj.level].push({
          id: obj.id,
          type: obj.typeName,
          name: obj.name
        });
      }

      const formattedReport: IReportLevel[] = Object.keys(groupedObjects)
        .map(levelKey => {
          const levelNum = Number(levelKey);
          return {
            level: levelNum,
            levelName: apiResponse.levels[levelNum] || `Уровень ${levelNum}`,
            objects: groupedObjects[levelKey].sort((a,b) => a.name.localeCompare(b.name))
          };
        })
        .sort((a, b) => a.level - b.level);

      setReportData(formattedReport);
      console.log(reportData)
    } else {
      alert("Не удалось загрузить и обработать данные. Проверьте консоль разработчика (F12) на наличие ошибок.");
    }

    setIsReportProcessing(false);
  };

  return (
    <div>
      <h2>Проверка обновлений ФИАС</h2>

      {isInfoLoading ? <p>Загрузка...</p> : updateInfo ? (
        <div style={{ padding: '15px', border: '1px solid lightgray' }}>
          <p><strong>Версия:</strong> {updateInfo.textVersion}</p>
          <p><strong>Дата:</strong> {updateInfo.date}</p>
          <button onClick={handleLoadReportData} disabled={isReportProcessing}>
            {isReportProcessing ? 'Загрузка...' : 'Загрузить и отобразить данные'}
          </button>
        </div>
      ) : <p>Не удалось загрузить информацию.</p>}

      {reportData && reportData.length > 0 && (
        <Table reportData={reportData} />
      )}
    </div>
  );
};
