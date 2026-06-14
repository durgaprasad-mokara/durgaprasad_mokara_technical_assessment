import { useState } from 'react';
import { useStore } from './store';

// Try 127.0.0.1 first, as Uvicorn explicitly binds to this IPv4 address by default
const API_URLS = ['http://127.0.0.1:8000/pipelines/parse', 'http://localhost:8000/pipelines/parse'];

export function SubmitButton() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      let response;
      let fetchError;

      for (const url of API_URLS) {
        try {
          response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nodes, edges }),
          });
          // Stop trying URLs if we successfully hit the server
          if (response) break;
        } catch (err) {
          fetchError = err;
        }
      }

      if (!response) {
        throw new Error('Could not connect. Please ensure your FastAPI backend is running on port 8000.');
      }

      const data = await response.json();

      if (!response.ok) {
        // Handle FastAPI validation errors smoothly without crashing
        const errorMessage = typeof data.detail === 'string' 
          ? data.detail 
          : JSON.stringify(data.detail) || 'Failed to parse pipeline';
        throw new Error(errorMessage);
      }

      setResult(data);
    } catch (err) {
      const isNetworkError = err.message === 'Failed to fetch';
      setError(isNetworkError ? 'Could not connect. Please ensure your FastAPI backend is running on port 8000.' : err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <button
        type="button"
        className="btn-primary"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? 'Submitting…' : 'Submit Pipeline'}
      </button>

      {result && (
        <div className="submit-result success" role="status">
          <strong>Pipeline parsed</strong>
          Nodes: {result.num_nodes}
          <br />
          Edges: {result.num_edges}
          <br />
          DAG: <span className={result.is_dag ? 'dag-status dag-yes' : 'dag-status dag-no'}>
            {result.is_dag ? 'Yes ✓' : 'No ✗'}
          </span>
        </div>
      )}

      {error && (
        <div className="submit-result error" role="alert">
          <strong>Submit failed</strong>
          {error}
        </div>
      )}
    </div>
  );
}
