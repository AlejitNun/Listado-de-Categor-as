import { useCategorias } from '../hooks/useCategorias'
import { useState } from 'react'
import Swal from 'sweetalert2'

function CategoriasList() {
  const { categorias, loading } = useCategorias()
  const [search, setSearch] = useState('')

  // Filtrar categorías según el texto de búsqueda y limitar a 10
  const categoriasFiltradas = categorias
    .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    .slice(0, 10) // Solo las primeras 10

  const handleVer = (categoriaName: string) => {
    Swal.fire({
      title: categoriaName,
      text: `Has seleccionado la categoría "${categoriaName}"`,
      icon: 'info',
      confirmButtonText: 'Cerrar',
    })
  }

  if (loading) {
    return <p className="text-center mt-8 text-gray-500">Cargando categorías...</p>
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Categorías de Productos</h2>

      {/* Input de búsqueda */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar categoría..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full p-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {categoriasFiltradas.length === 0 ? (
        <p className="text-center text-gray-500">No se encontraron categorías.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categoriasFiltradas.map(categoria => (
            <div
              key={categoria.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow flex flex-col"
            >
              <img
                src={categoria.image}
                alt={categoria.name}
                className="h-40 w-full object-cover"
              />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">{categoria.name}</h3>
                <button
                  onClick={() => handleVer(categoria.name)}
                  className="mt-auto rounded-md bg-pink-600 px-4 py-2 text-sm font-semibold text-white hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-pink-500"
                >
                  Ver
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default CategoriasList

