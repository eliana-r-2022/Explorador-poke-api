import { useState, useEffect } from "react";

export function useFetch<T>(url: string, offset: number) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${url}&offset=${offset}`);
        if (!response.ok) throw new Error("Error al conectar con la API");

        const baseData = await response.json();

        // Esta es la lógica clave que ya tenías para traer las imágenes y detalles en la grilla
        if (baseData.results && baseData.results[0]?.url) {
          const detailedPromises = baseData.results.map(
            async (p: { url: string }) => {
              const res = await fetch(p.url);
              return res.json();
            },
          );
          const results = await Promise.all(detailedPromises);
          setData(results as unknown as T);
        } else {
          // Si no tiene .results (por ejemplo, cuando busques el detalle de un solo Pokémon)
          setData(baseData);
        }
      } catch (err) {
        // Comprobamos si el error es una instancia del objeto Error nativo
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Ocurrió un error inesperado");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url, offset]); // Se vuelve a ejecutar si cambia la URL o el offset (paginación)

  return { data, loading, error };
}
