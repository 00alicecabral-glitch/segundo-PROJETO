
import { useState } from 'react';
import {
  IonAlert,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonMenuButton,
  IonPage
} from '@ionic/react';

import { getRegistrations, removeRegistration } from '../data/registrationStorage';
import './Cadastrados.css';

const Cadastrados: React.FC = () => {
  const [registrations, setRegistrations] = useState(() => getRegistrations());
  const [deleteIndex, setDeleteIndex] = useState<number | null>(null);

  const confirmRemoval = () => {
    if (deleteIndex === null) {
      return;
    }

    removeRegistration(deleteIndex);
    setRegistrations(getRegistrations());
    setDeleteIndex(null);
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton menu="first" autoHide={false} />
          </IonButtons>
          <IonTitle>Cadastrados</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent>
        <div className="cadastrados-container">
          {registrations.map((registration, index) => (
            <IonCard key={index}>
              <IonCardHeader>
                <IonCardTitle>{registration.name}</IonCardTitle>
              </IonCardHeader>

              <IonCardContent>
                <IonItem>
                  <IonLabel>
                    <p>{registration.phone}</p>
                  </IonLabel>
                </IonItem>

                <div className="cadastrados-actions">
                  <IonButton
                    routerLink={`/register?edit=${index}`}
                    className="botao-atualizar"
                  >
                    Atualizar
                  </IonButton>

                  <IonButton
                    className="botao-remover"
                    onClick={() => setDeleteIndex(index)}
                  >
                    Remover
                  </IonButton>
                </div>
              </IonCardContent>
            </IonCard>
          ))}

          {registrations.length > 0 && (
            <IonButton className="novo-cadastro" routerLink="/register" >
              Novo cadastro
            </IonButton>
          )}
        </div>

        <IonAlert
          isOpen={deleteIndex !== null}
          header="Remover cadastro"
          message="Deseja realmente remover este cadastro?"
          buttons={[
            {
              text: 'Cancelar',
              role: 'cancel',
            },
            {
              text: 'Remover',
              role: 'destructive',
              handler: confirmRemoval,
            },
          ]}
          onDidDismiss={() => setDeleteIndex(null)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Cadastrados;
