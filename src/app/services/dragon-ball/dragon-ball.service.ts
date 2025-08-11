import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DragonBallService {
  constructor(private httpClient: HttpClient) {}
  getAllCharacters() {
    const respone = this.httpClient.get(
      `https://dragonball-api.com/api/characters?page=1&limit=20`
    ); //page=1 and limit=20
    return respone;
  }
  getCharacterById(id: string) {
    const respone = this.httpClient.get(
      `https://dragonball-api.com/api/characters/${id}`
    );
    return respone;
  }
}
