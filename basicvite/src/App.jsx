import Youtube from "./youtube";
import Counter from "./Counter";
import BasicReact from "./BasicReact";
import TailwindProps from "./TailwindProps";
import Bgchanger from "./Bgchanger";
import Passwordgenerator from "./Passwordgenerator";
import CustomHooks from "./Customhooks";
import Reactrouter from "./Reactrouter";
import ContextApi from "./ContextApi";
import DarkTheme from "./DarkTheme";
import ContextAPILocalStorage from "./ContextAPI_LS";
import Lang1 from "./LangComponents/Lang1";
import { LanguageProvider } from "./context/LanguageContext";
import EnhancedGreet from "./HigherOrderComponents/Greet";

function App() {
  const today = new Date().toLocaleDateString();
  // format to "dd-mm-yyyy"
  // const formattedDate = `${today.getDate().toString().padStart(2, '0')}-${(today.getMonth() + 1).toString().padStart(2, '0')}-${today.getFullYear()}`;
  return (
    <>
      {/* <BasicReact /> */}
      {/* <Youtube /> */}
      {/* <Counter/> */}
      {/* <TailwindProps name="Thar Desert" location="Rajastan" date={today} /> */}
      {/* <Bgchanger /> */}
      {/* <Passwordgenerator/> */}
      {/* <CustomHooks/> */}
      {/* <Reactrouter/> */}
      {/* <ContextApi/> */}
      {/* <DarkTheme/> */}
      {/* <ContextAPILocalStorage/> */}
      {/* <LanguageProvider>

        <Lang1 />
      </LanguageProvider> */}
      <EnhancedGreet name="shri"></EnhancedGreet>
    </>
  );
}

export default App;
