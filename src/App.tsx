import Dashboard from "./components/dashboard";
import Header from "./components/header";

function App() {
  return (
    <main className="bg-black">
      <h1>Welcome to Supabase</h1>
      <Header />
      <Dashboard />
    </main>
  );
}

export default App;
