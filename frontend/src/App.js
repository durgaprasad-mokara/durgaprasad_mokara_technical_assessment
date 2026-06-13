import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>VectorShift</h1>
          <p>Build, connect, and validate your AI workflow</p>
        </div>
        <div className="app-avatar">VS</div>
      </header>
      <main className="app-main">
        <PipelineToolbar />
        <PipelineUI />
      </main>
    </div>
  );
}
