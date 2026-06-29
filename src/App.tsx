import { Theme } from './settings/types';
import { ResumeWebsite } from './components/generated/ResumeWebsite';

let theme: Theme = 'light';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  return <ResumeWebsite />;
}

export default App;