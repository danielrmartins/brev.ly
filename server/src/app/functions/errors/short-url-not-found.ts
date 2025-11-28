export class ShortUrlNotFound extends Error {
  constructor() {
    super('The short URL was not found.')
  }
}
