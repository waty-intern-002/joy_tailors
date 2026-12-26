
import keycloak from "./keycloak.js";
import "./App.css";
function App({ authenticated }) {
  const handleLogin = () => {
    keycloak.login();
  };
  const handleLogout = () => {
    keycloak.logout({
      redirectUri: window.location.origin,
    });};
  return (
    <div className="div">
      <div className="div1">
        <img src="/Joy Tailors Logo.png" alt="Joy Tailors Logo" className="logo"
/>
        <marquee behavior="scroll"  direction="left" className="mar">
  collections: Round neck blouse, Boat neck blouse, High neck blouse, Puff sleeve blouse,
   Bridal blouse, Daily wear blouse, Party wear blouse, Reception blouse, Hand embroidery blouse, Zardosi work blouse
</marquee>
        <h1 className="h1">Welcome to Joy Tailors</h1>
        {authenticated ? (
          <>
            <p>You are successfully logged in</p>
            <button onClick={handleLogout}>
              Sign out
            </button>
          </>
        ) : ( 
          <>
            <button onClick={handleLogin}>
              Sign In 
            </button>
          </>
        )}
      </div>
      <hr className="line"></hr>
        <address className="add">
  Jeba garden Tirunelveli, Tamil Nadu<br />
  Phone:<a href="https://wa.me/919952614002">+91 9952614002 </a><br />
  Email: <a href="https://mail.google.com/mail/?view=cm&fs=1&to=joytailors@gmail.com">joytailors@gmail.com</a>
</address> 
    </div>
  );
}export default App;