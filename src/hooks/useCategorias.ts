import { useEffect, useState } from 'react'
import type { Categoria } from '../types/categoria'
import Swal from 'sweetalert2'

export function useCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const res = await fetch('https://api.escuelajs.co/api/v1/categories')
        if (!res.ok) throw new Error('Error al obtener categorías')
        const data: Categoria[] = await res.json()
        setCategorias(data)
      } catch (error) {
        console.error(error)
        Swal.fire('Error', 'No se pudieron cargar las categorías', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchCategorias()
  }, [])

  return { categorias, loading }
}
