import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar, IonButton } from '@ionic/react';
import { useParams } from 'react-router';

import ExploreContainer from '../components/ExploreContainer';
import './Page.css';

const Page: React.FC = () => {
  const { name = 'Início' } = useParams<{ name: string }>();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton menu= "first" autoHide={false} />
          </IonButtons>
          <IonTitle>{}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{name}</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="Início">
  <h1>Seja bem-vindo!</h1>
  <span>Escolha uma opção para continuar.</span>
  <div className="Início-botoes">
    <IonButton routerLink="/login" expand="block">Login</IonButton>
    <IonButton routerLink="/Register" expand="block">Cadastros</IonButton>
  </div>
</div>
        

        
        
      </IonContent>
    </IonPage>
  );
};

export default Page;
