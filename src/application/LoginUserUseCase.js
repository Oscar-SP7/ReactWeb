export class LoginUserUseCase {
  constructor(apiService) {
    this.apiService = apiService;
  }

  async execute(username, password) {
    return await this.apiService.login(username, password);
  }
}