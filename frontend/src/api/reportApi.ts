import { httpClient } from './httpClient'

export const downloadKaryawanReport = async () => {
  const response = await httpClient.get('/karyawan/report/pdf', {
    responseType: 'blob',
  })
  return response.data as Blob
}
