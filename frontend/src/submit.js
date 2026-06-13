import { useState } from 'react';
import { useStore } from './store';

const API_URL = 'http://localhost:8000/pipelines/parse';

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
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Failed to parse pipeline');
      }

      setResult(data);
    } catch (err) {
      setError(err.message || 'Could not reach backend. Is it running on port 8000?');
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
