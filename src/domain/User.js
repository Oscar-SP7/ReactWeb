export class User {
  constructor(username, password, email = null) {
    this.username = username;
    this.password = password;
    this.email = email;
  }
}