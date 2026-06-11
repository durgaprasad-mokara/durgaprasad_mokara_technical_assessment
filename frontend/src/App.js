import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>Pipeline Editor</h1>
          <p>Build, connect, and validate your workflow</p>
        </div>
      </header>
      <main className="app-main">
        <PipelineToolbar />
        <PipelineUI />
      </main>
    </div>
  );
}
