import { useNavigate, Link } from "react-router-dom";

function LoginPage() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // aquí luego puedes validar usuario
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>

      <div style={styles.card}>
        <h2 style={styles.title}>Login</h2>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Email"
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Password"
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            SIGN IN
          </button>

        </form>

        <p style={styles.text}>
          Don't have an account? <Link to="/signup">Sign up</Link>
        </p>

      </div>

    </div>
  );
}

const styles = {

  container:{
    display:"flex",
    justifyContent:"center",
    alignItems:"center",
    height:"80vh"
  },

  card:{
    width:"420px",
    textAlign:"center"
  },

  title:{
    marginBottom:"20px"
  },

  input:{
    width:"100%",
    padding:"12px",
    marginBottom:"15px",
    border:"1px solid #ccc",
    borderRadius:"4px"
  },

  button:{
    width:"100%",
    padding:"12px",
    backgroundColor:"#1976d2",
    color:"white",
    border:"none",
    borderRadius:"4px",
    cursor:"pointer"
  },

  text:{
    marginTop:"15px"
  }

};

export default LoginPage;