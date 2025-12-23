// Simplified task store for demos — components use axios directly in this project.
// Export a tiny helper to keep imports working but keep logic simple.
import axios from 'axios';

export function useTaskStore() {
  return {
    tasks: [],
    fetchTasks: async () => {
      try {
        const res = await axios.get('/api/tasks');
        return res.data || [];
      } catch (err) {
        return [];
      }
    }
  };
}

