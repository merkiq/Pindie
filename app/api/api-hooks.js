import { useState, useEffect } from 'react'
import { getNormalizedGamesDataByCategory, isResponseOk } from './api-utilits'

export const useGetDataByCategory = (endpoint, category) => {
  const [data, setData] = useState(null);
  useEffect(() => {
    async function fetchData() {
      const data = await getNormalizedGamesDataByCategory(endpoint, category);
      // при недоступном сервере показываем пустой список, а не роняем страницу
      setData(isResponseOk(data) ? data : []);
    }
    fetchData();
  }, []);
  return data;
};