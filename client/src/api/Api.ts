/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-explicit-any */

import type { RawAxiosRequestConfig } from 'axios';
import api from './axios';

export class Api {
  static async get<R>(url: string, config?: RawAxiosRequestConfig | undefined): Promise<R> {
    return (await api.get<R>(url, config)).data;
  }

  static async post<D, R>(url: string, data?: D): Promise<R> {
    return (await api.post<R>(url, data)).data;
  }

  static async put<D, R>(url: string, data?: D): Promise<R> {
    return (await api.put<R>(url, data)).data;
  }

  static async patch<D, R>(url: string, data?: D): Promise<R> {
    return (await api.patch<R>(url, data)).data;
  }

  static async delete<D, R>(url: string, data?: D): Promise<R> {
    return (await api.delete<R>(url, { data })).data;
  }
}

// export function buildFormData(data: any) {
//   const bodyFormData = new FormData();
//   recursiveBuild(bodyFormData, data);
//   return bodyFormData;
// }

// function recursiveBuild(formData: FormData, data?: any, parentKey?: string) {
//   if (data && Array.isArray(data)) {
//     const arr = data as string[];

//     for (let i = 0; i < arr.length; i += 1) {
//       recursiveBuild(formData, arr[i], `${parentKey}[${i}]`);
//     }
//   } else if (data && typeof data === 'object' && !(data instanceof Date) && !(data instanceof File) && !(data instanceof Blob)) {
//     Object.keys(data).forEach((key) => {
//       recursiveBuild(formData, data[key], parentKey ? `${parentKey}[${key}]` : key);
//     });
//   } else if (typeof data !== 'undefined' && data != null) {
//     formData.append(parentKey!, data);
//   }
// }
