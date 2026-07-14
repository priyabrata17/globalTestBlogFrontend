import Routing from "./rout/Rout";
import { Toaster } from "sonner";

function App() {
  return (
    <>
      <div className="w-full bg-black">
        <Toaster position="top-center" richColors />
        <Routing />
      </div>
    </>
  );
}

export default App;
