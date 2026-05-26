import { useEffect, useState } from "react";
import { getTasks } from "../api/taskApi.js";

export default function useTasks(options, refreshKey = 0) {
  const [tasks, setTasks] = useState([]);
  const [pageInfo, setPageInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTasks() {
      setLoading(true);
      setError("");

      try {
        const response = await getTasks(options);
        if (!active) {
          return;
        }

        const data = response.data;
        setTasks(data.content || []);
        setPageInfo({
          pageNumber: data.pageNumber,
          pageSize: data.pageSize,
          totalElements: data.totalElements,
          totalPages: data.totalPages,
          first: data.first,
          last: data.last
        });
      } catch (exception) {
        if (active) {
          setError(exception.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadTasks();

    return () => {
      active = false;
    };
  }, [options.page, options.size, options.sortBy, options.direction, refreshKey]);

  return { tasks, pageInfo, loading, error };
}
