export class LoginViewModel {
  constructor(loginUseCase) {
    this.loginUseCase = loginUseCase;
  }

  validate(username, password) {
    if (!username || !password) {
      return "Usuario y contraseña son obligatorios";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      return "El usuario debe ser un correo válido";
    }

    return null;
  }

  async login(username, password) {
    const validationError = this.validate(username, password);
    if (validationError) {
      return { success: false, error: validationError };
    }

    const ok = await this.loginUseCase.execute(username, password);
    if (!ok) {
      return { success: false, error: "Credenciales inválidas" };
    }

    return { success: true };
  }
}
