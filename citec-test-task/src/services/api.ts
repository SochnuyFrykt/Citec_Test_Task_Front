const BASE_URL = "https://localhost:7487/api";

export const GetUpdateDataFile = async () => {
  return await fetch(_url, {
    method: 'GET',
  })
    .then(res => res.json())
    .catch(e => console.log(e));
}
import type { IFile } from "../types/File.ts";

export const GetUpdateDataFile = async (): Promise<IFile | undefined> => {
  try {
    const response = await fetch(`${BASE_URL}/DownloadFiles/LastDownloadFileInfo`, {
      method: 'GET',
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (e) {
    console.error("Ошибка при получении информации о файле:", e);
  }
};