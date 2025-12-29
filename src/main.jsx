import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./presentation/pages/LoginPage";
import RegisterPage from "./presentation/pages/RegisterPage";
import HomePage from "./presentation/pages/HomePage";
import { HomeViewModel } from "./presentation/viewmodels/HomeViewModel";
import { ApiService } from "./infrastructure/ApiService";
import { LocalStorageUserRepository } from "./infrastructure/LocalStorageUserRepository";
import { LoginUserUseCase } from "./application/LoginUserUseCase";
import { RegisterUserUseCase } from "./application/RegisterUserUseCase";
import { LoginViewModel } from "./presentation/viewmodels/LoginViewModel";
import { RegisterViewModel } from "./presentation/viewmodels/RegisterViewModel";

const apiService = new ApiService();
const userRepo = new LocalStorageUserRepository();

const loginVM = new LoginViewModel(new LoginUserUseCase(apiService));
const registerVM = new RegisterViewModel(new RegisterUserUseCase(userRepo));
const homeVM = new HomeViewModel(userRepo);

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage viewModel={loginVM} />} />
      <Route path="/register" element={<RegisterPage viewModel={registerVM} />} />
      <Route path="/home" element={<HomePage viewModel={homeVM} />} />

    </Routes>
  </BrowserRouter>
);





