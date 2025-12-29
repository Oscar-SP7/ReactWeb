export class RegisterUserUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  execute(user) {
    this.repository.save(user);
  }
}