import Keycloak from "keycloak-js";
const keycloak = new Keycloak({
  url: "http://localhost:8080",
  realm: "Joy_tailor",
  clientId: "joy_tailor",
});
export default keycloak;
