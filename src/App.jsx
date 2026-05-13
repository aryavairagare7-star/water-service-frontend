import { ToastContainer } from 'react-toastify';
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <AppRoutes />
      <ToastContainer />
    </>
  );
}

export default App;

