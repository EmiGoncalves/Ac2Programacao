import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Storage {
  
  setSessionStorage(key: string, value: any,  ): void {
    sessionStorage.setItem(key, JSON.stringify(value));
  }
  getSessionStorage(key: string): any {
    const item = sessionStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  }
}