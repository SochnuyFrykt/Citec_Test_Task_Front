const BASE_URL = "https://localhost:7487/api";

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

export const ProcessArchiveByUrl = async (url: string) => {
  try {
    const fullUrl = `${BASE_URL}/Directory/unzip_file`;

    const response = await fetch(fullUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(url)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`HTTP error! Status: ${response.status}. Body: ${errorText}`);
    }
    return await response.json();
  } catch (e) {
    console.error("Ошибка при обработке архива:", e);
  }
};