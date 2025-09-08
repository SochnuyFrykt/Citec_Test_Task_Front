const _url = "https://localhost:7487/api/DownloadFiles/LastDownloadFileInfo"

export const GetUpdateDataFile = async () => {
  return await fetch(_url, {
    method: 'GET',
  })
    .then(res => res.json())
    .catch(e => console.log(e));
}