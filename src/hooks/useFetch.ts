import { useState, useEffect } from "react";

export function useFetch<T>(url: string, offset: number) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Validación inteligente de URL:
        // Si la URL es para la lista general (tiene 'limit='), le sumamos el offset.
        // Si es un detalle individual (un ID), usamos la URL limpia.
        let finalUrl = url;
        if (url.includes("limit=") && !url.includes(`offset=`)) {
          finalUrl = `${url}&offset=${offset}`;
        }

        const response = await fetch(finalUrl);
        if (!response.ok) throw new Error("Error al conectar con la API");

        const baseData = await response.json();

        // Lógica para traer las imágenes y detalles en la grilla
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
          // Si no tiene .results (cuando se busca el detalle de un solo Pokémon)
          setData(baseData);
        }
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Ocurrió un error inesperado");
        }
      } finally {
        // <--- ¡Corregido acá!
        setLoading(false);
      }
    };

    fetchData();
  }, [url, offset]);

  return { data, loading, error };
}
