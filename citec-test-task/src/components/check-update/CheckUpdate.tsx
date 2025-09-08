import {useEffect, useState} from "react";
import type {IFile} from "../../types/File.ts";
import {GetUpdateDataFile} from "../../services/api.ts";

export const CheckUpdate = () => {
  const [isLoadingInfo, setIsLoadingInfo] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [updateInfo, setUpdateInfo] = useState<IFile>({
    versionId: 0,
    textVersion: "",
    garXMLFullURL: "",
    garXMLDeltaURL: "",
    expDate: "",
    date: "",
  })

  useEffect(() => {
    const fetchFileInfo = async () => {
      setIsLoadingInfo(true);
      const data = await GetUpdateDataFile();
      if (data) {
        setUpdateInfo(data);
      }
      setIsLoadingInfo(false);
    };

    fetchFileInfo();
  }, []);

  const handleCheckUpdate = async () => {
    if (!updateInfo?.garXMLDeltaURL) {
      alert("URL для обработки не найден!");
      return;
    }
    setIsLoadingInfo(true);
    const data = await GetUpdateDataFile();
    setIsProcessing(true);
    if (data) {
      setUpdateInfo(data);
      setIsProcessing(false);
    }
    
    setIsLoadingInfo(false);
  };


  return (
    <div>
      <h2>Проверка обновлений ФИАС</h2>

      {isLoadingInfo ? (
        <p>Загрузка информации о последнем обновлении...</p>
      ) : updateInfo ? (
        <div>
          <p><strong>Версия:</strong> {updateInfo.textVersion}</p>
          <p><strong>Ссылка для скачивания обновленного файла:</strong> {updateInfo.garXMLDeltaURL}</p>
          {/*<p><strong>Ссылка для скачивания полного файла:</strong> {updateInfo.garXMLFullURL}</p>*/}
          <p><strong>Дата:</strong> {updateInfo.date}</p>
          <button
            onClick={handleCheckUpdate}
            disabled={isProcessing}
          >
            Проверить обновления
          </button>
        </div>
      ) : (
        <p>Не удалось загрузить информацию об обновлениях.</p>
      )}
    </div>
  );
}