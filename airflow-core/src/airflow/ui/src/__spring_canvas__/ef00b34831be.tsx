/* GENERATED — ad-hoc vite-react page fork. Confined to /__spring_canvas__/ef00b34831be. */
import { Component, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
// The TARGET VIEW module — host-resolved from the route out of band. NOT the app's
// App/Routes: mounting the route table would let its catch-all path="*" Navigate the
// reserved route away. We mount the matched view directly at its own root.
import AdHocView from '/airflow-core/src/airflow/ui/src/__spring_canvas__/ef00b34831be.view';
// Re-supply the app CSS so the fork is styled like the real app.
import '../../../../../../airflow-core/src/airflow/ui/src/index.css';

class SpringCanvasBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { didError: false };
  }
  static getDerivedStateFromError() {
    return { didError: true };
  }
  render() {
    // The rev marker sits on the root in EITHER branch — outside the throwing children.
    return (
      <div data-adhoc-rev="ef00b34831be">
        {this.state.didError ? (
          <div role="alert" data-adhoc-state="error">Ad-hoc render error.</div>
        ) : (
          this.props.children
        )}
      </div>
    );
  }
}

const el = document.getElementById('root');
if (el) {
  createRoot(el).render(
    <StrictMode>
      {/* Providers ONLY from main.tsx (MemoryRouter here, NOT the app's BrowserRouter
          route table). Seed it at the target route so a view using router hooks resolves. */}
      <MemoryRouter initialEntries={['/']}>
        {/* Boundary renders the data-adhoc-rev root; a throwing view keeps the marker. */}
        <SpringCanvasBoundary>
          <AdHocView />
        </SpringCanvasBoundary>
      </MemoryRouter>
    </StrictMode>,
  );
}
