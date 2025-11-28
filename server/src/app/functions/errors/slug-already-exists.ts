export class SlugAlreadyExists extends Error {
  constructor() {
    super('The provided slug already exists.')
  }
}
