import CategoriasList from './components/CategoriasList'

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-pink-600 py-4 shadow-md">
        <h1 className="text-center text-white text-2xl font-bold">
          Tienda de Productos
        </h1>
      </header>

      <main className="py-8">
        <CategoriasList />
      </main>
    </div>
  )
}

export default App
