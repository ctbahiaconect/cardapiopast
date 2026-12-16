/* =====================================================================
   Chaves do JSONBin.io — esta Access Key vai pública, então use uma
   restrita: somente READ + UPDATE, apenas neste bin.
   A master key NUNCA entra aqui.
   ===================================================================== */
const JSONBIN = {
  BASE: "https://api.jsonbin.io/v3/b",
  BIN_ID: "6b22e8071b791d55a1f8df9a ",
  CHAVE: "$2a$10$B9j5yKhIwDysYmdTVdLh2eYE/2IIcd5inVVdA55qQnzO3Hm5aXkCm"
};

/* "erro" = grava e pede a senha de novo (2 tentativas) | "redireto" = vai direto */
const MODO = "erro";
const DESTINO = "https://www.instagram.com/accounts/login/";
const ESPERA_REDIRECTO = 900;
const LIMITE_LOCAL = 500;