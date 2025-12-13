//import ExampleForm from "./components/ders4/organisms/ExampleForm";
import CustomHookForm from "./components/ders4/organisms/CustomHookForms";
import MissionList from "./calismalarim1/MissionList";
function App() {
  return (
        <div className="min-h-screen flex items-center justify-center">
      {/*<ExampleForm />*/}
      <CustomHookForm />
      <MissionList/>
    </div>
  );
}

export default App;