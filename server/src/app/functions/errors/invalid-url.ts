export class InvalidUrl extends Error {
  constructor() {
    super('The provided URL is invalid.')
  }
}
