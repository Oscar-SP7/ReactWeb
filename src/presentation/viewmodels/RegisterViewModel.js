import { User } from "../../domain/User";

export class RegisterViewModel {
  constructor(registerUseCase) {
    this.registerUseCase = registerUseCase;
  }

  validate(username, password, email) {
    if (!username || !password) {
      return "Usuario y contraseña son obligatorios";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(username)) {
      return "El usuario debe ser un correo válido";
    }

    if (email && !emailRegex.test(email)) {
      return "El email no tiene un formato válido";
    }

    if (password.length < 6) {
      return "La contraseña debe tener al menos 6 caracteres";
    }

    return null;
  }

  register(username, password, email) {
    const validationError = this.validate(username, password, email);
    if (validationError) {
      return { success: false, error: validationError };
    }

    const user = new User(username, password, email || null);
    this.registerUseCase.execute(user);

    return { success: true };
  }
}
