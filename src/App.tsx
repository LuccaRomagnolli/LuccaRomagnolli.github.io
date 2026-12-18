import { Provider } from './store';
import { Shell } from './ui';

export function App() {
  return (
    <Provider>
      <Shell />
    </Provider>
  );
}
