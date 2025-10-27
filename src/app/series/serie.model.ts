export class Serie {
  id: number = 0;
  name: string = '';
  channel: string = '';
  seasons: number = 0;
  description?: string;
  image?: string;
  poster?: string;

  constructor(init?: Partial<Serie>) {
    Object.assign(this, init);
  }
}
