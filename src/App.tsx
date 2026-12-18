import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';

import Menu from './components/Menu';
import Page from './pages/Page';
import Loader from './pages/Loader';
import Login from './pages/Login';
import Register from './pages/Register';
import Cadastrados from './pages/Cadastrados';
import Home from './pages/Home';

import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';

import './theme/variables.css';

setupIonicReact();

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <Menu />

        <IonRouterOutlet id="main">
          <Route path="/" element={<Navigate to="/folder/Início" replace />} />
          <Route path="/folder/:name" element={<Page />} />
          <Route path="/Loader" element={<Loader />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Register" element={<Register />} />
          <Route path="/cadastrados" element={<Cadastrados />} />
          <Route path="/home" element={<Home />} />
        </IonRouterOutlet>

      </IonReactRouter>
    </IonApp>
  );
};

export default App;