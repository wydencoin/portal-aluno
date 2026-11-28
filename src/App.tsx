import { BrowserRouter, Route, Routes } from "react-router-dom";
import { LayoutAluno } from "./components/layout/LayoutAluno";
import { RotaProtegida } from "./components/layout/RotaProtegida";
import { SaldoProvider } from "./contexts/SaldoProvider";
import Catalogo from "./pages/Catalogo";
import ComoGanhar from "./pages/ComoGanhar";
import Extrato from "./pages/Extrato";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login";
import MeusResgates from "./pages/MeusResgates";
import NaoEncontrada from "./pages/NaoEncontrada";
import Resgatar from "./pages/Resgatar";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          element={
            <RotaProtegida>
              <SaldoProvider>
                <LayoutAluno />
              </SaldoProvider>
            </RotaProtegida>
          }
        >
          <Route index element={<Inicio />} />
          <Route path="extrato" element={<Extrato />} />
          <Route path="como-ganhar" element={<ComoGanhar />} />
          <Route path="catalogo" element={<Catalogo />} />
          <Route path="catalogo/:id" element={<Resgatar />} />
          <Route path="resgates" element={<MeusResgates />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
