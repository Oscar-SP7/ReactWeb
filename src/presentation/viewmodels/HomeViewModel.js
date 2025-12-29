export class HomeViewModel {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  getUsers() {
    return this.userRepository.getAll();
  }
}
