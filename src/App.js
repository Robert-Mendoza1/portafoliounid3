import logo from './logo.svg';
import perfil from './image/perfil.png';
import './App.css';
import perfilIA from './image/perfilIA.png';
import { useGoogleLogin } from '@react-oauth/google';

function App() {
  const login = useGoogleLogin({
    onSuccess: tokenResponse => console.log('Login Success:', tokenResponse),
    onError: error => console.log('Login Failed:', error)
  });

  return (
    <div className="App">
      <header className="App-header">
        <img src={perfil} style={{ width: '200px' }} alt="logo" />
        <h1>
          Evaluacion Parcial 1
        </h1>
        <h3>
          Alumno: Mendoza Sanchez Jesus Roberto
        </h3>

        <a
          className="App-link"
          href="https://www.linkedin.com/in/jesus-roberto-mendoza-sanchez-096b703a4/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <p style={{ marginBottom: '0px' }}>
            LINKEDIN DE MI PERFIL
          </p>
        </a>

        <a
          className="App-link"
          href='/documentos.html'
          target="_blank"
          rel="noopener noreferrer"
        >
          <p style={{ marginBottom: '0px' }}>
            DOCUMENTACION PARCIAL 1
          </p>
        </a>

        <a
          className="App-link"
          href='/documentos2.html'
          target="_blank"
          rel="noopener noreferrer"
        >
          <p style={{ marginBottom: '50px' }}>
            DOCUMENTACION PARCIAL 2
          </p>
        </a>

        <button onClick={() => login()} style={{
          backgroundColor: '#ffffff',
          color: '#3c4043',
          border: 'none',
          padding: '10px 16px',
          borderRadius: '4px',
          fontSize: '16px',
          fontFamily: '"Google Sans", Roboto, Arial, sans-serif',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          cursor: 'pointer',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)'
        }}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google logo" style={{ width: '24px', height: '24px' }} />
          Iniciar sesión con Google
        </button>

      </header>
    </div>
  );
}

export default App;
