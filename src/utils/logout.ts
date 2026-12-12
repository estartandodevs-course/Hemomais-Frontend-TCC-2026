export function logout() {
  sessionStorage.removeItem("token");
  sessionStorage.removeItem("preTriagemId");
  sessionStorage.removeItem("sexoInformado");
}
