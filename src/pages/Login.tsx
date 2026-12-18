import {IonCard, IonCardContent, IonPage, IonHeader, IonToolbar, IonTitle, IonCardHeader, IonButtons, IonMenuButton, IonCardSubtitle, IonCardTitle, IonInput, IonItem, IonList, IonButton } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Login.css';
import { useNavigate } from 'react-router-dom';
 
const Login: React.FC = () => {
  const navigate = useNavigate();

  return (

    <IonPage>
  <IonHeader>
    <IonToolbar>
      <IonButtons slot="start">
        <IonMenuButton menu="first" autoHide={false} />
        <IonTitle>Login</IonTitle>
      </IonButtons>
    </IonToolbar>
  </IonHeader>

  <div className='tela-login'>
     <IonCard>
      <IonCardHeader>
        <IonCardTitle className='minha-frase'>Login</IonCardTitle>
      </IonCardHeader>
      <IonCardContent>
        <IonItem>
        <IonInput type="email" label="E-mail" labelPlacement="floating" placeholder="Insira o texto"></IonInput>
      </IonItem>
<IonItem>
        <IonInput type="password" label="Senha" labelPlacement="floating" placeholder="Insira o texto"></IonInput>
      </IonItem>
      <IonItem>
      <IonButton fill='clear'>Esqueci a senha/e-mail</IonButton>
      </IonItem>
<IonItem>
    
      <IonButton className='botao-cadastro' routerLink='/Register' expand='block' fill='clear'>Cadastre-se</IonButton>
      <IonButton
    expand="block"
    onClick={() => navigate('/home')}
    
>
    LOGIN
</IonButton>
      </IonItem>
    
      </IonCardContent>
    </IonCard>
    </div>
    </IonPage>
  );
};

export default Login;
