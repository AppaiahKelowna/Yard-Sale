function App() {
  return (
    <div className="h-screen">
      <header className="h-1/4 flex items-center justify-center">
        <h5 className="text-4xl font-bold">Yard Sale</h5>
      </header>
      <main className="h-3/5 bg-gray-200 flex items-center p-4 justify-center">
        <input
          placeholder="enter the description"
          className="h-1/4 w-64 bg-white p-2"
        ></input>
        <button className="h-1/4 bg-blue-800 text-white px-4 py-2 rounded w-32">
          submit
        </button>
      </main>
      <footer className="flex justify-center">
        <h5 className="text-3xl">Canada</h5>
      </footer>
    </div>
  );
}

export default App;
