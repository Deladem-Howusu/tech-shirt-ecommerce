import { useState } from "react";
import { Toaster } from "sonner";
import Editor from "./components/Editor";
import StartScreen from "./components/StartScreen";
import StudioProvider from "./state/StudioProvider";
import "./studio.css";

export default function Studio() {
  const [design, setDesign] = useState(null);

  return (
    <>
      {design ? (
        <StudioProvider initialDesign={design}>
          <Editor onExit={() => setDesign(null)} />
        </StudioProvider>
      ) : (
        <StartScreen onOpen={setDesign} />
      )}
      <Toaster theme="dark" position="top-center" duration={2600} offset={72} mobileOffset={72} />
    </>
  );
}
