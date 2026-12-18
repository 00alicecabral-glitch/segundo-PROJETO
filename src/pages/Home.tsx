import './Home.css';
import { IonAvatar, IonChip, IonLabel, IonPage, IonContent, IonItem, IonInput, IonFab,
  IonFabButton,
  IonIcon,
  IonInfiniteScroll,
  IonInfiniteScrollContent, IonList, IonText, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonTextarea } from '@ionic/react';
import React, { useRef, useState } from 'react';
import { cameraOutline } from 'ionicons/icons';
const Home: React.FC = () => {
     const [nome, setNome] = useState(
    localStorage.getItem('nomeUsuario') || ''
  );
  const [foto, setFoto] = useState(
  localStorage.getItem('fotoUsuario') || ''
);
const inputFoto = useRef<HTMLInputElement>(null);
const [cards, setCards] = useState(
  Array.from({ length: 6 }, (_, index) => ({
    id: index,
    imagem: '',
    titulo: '',
    descricao: ''
  }))
);

const atualizarCard = (index: number, dados: any) => {
  const novosCards = [...cards];

  novosCards[index] = {
    ...novosCards[index],
    ...dados
  };

  setCards(novosCards);
  localStorage.setItem('meusCards', JSON.stringify(novosCards));
};
return (
    <IonPage>
<IonText >
        <h1 className="minha-frase">My world</h1>
      </IonText>

        <IonContent className="ion-padding">
             <IonChip>
      <IonAvatar onClick={() => inputFoto.current?.click()}>
    <img src={foto || 'https://ionicframework.com/docs/img/demos/avatar.svg'} />
  </IonAvatar>

  <IonInput
    value={nome}
    placeholder=""
    onIonInput={(e) => {
      const valor = e.detail.value || '';
      setNome(valor);
      localStorage.setItem('nomeUsuario', valor);
    }}
  />
      </IonChip>
      <input
  type="file"
  accept="image/*"
  ref={inputFoto}
  onChange={(e) => {
    const arquivo = e.target.files?.[0];
    if (arquivo) setFoto(URL.createObjectURL(arquivo));
  }}
  hidden
/>
         <IonText >
        <h2 className="Dreams">Dreams</h2>
      </IonText>

  <div className="container-cards">
    {cards.map((card, index) => (
      <IonCard className="card-menor" key={card.id}>
      {card.imagem && (
        <img src={card.imagem} alt="Imagem adicionada" />
      )}

      <label>
        + Adicionar imagem
        <input
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const arquivo = e.target.files?.[0];

            if (arquivo) {
              const leitor = new FileReader();

              leitor.onload = () => {
                atualizarCard(index, {
                  imagem: leitor.result as string
                });
              };

              leitor.readAsDataURL(arquivo);
            }

            e.target.value = '';
          }}
        />
      </label>

      <IonCardHeader>
        <IonInput
          placeholder="Digite seu título"
          value={card.titulo}
          onIonInput={(e) =>
            atualizarCard(index, {
              titulo: e.detail.value || ''
            })
          }
        />
      </IonCardHeader>

      <IonCardContent>
        <IonTextarea
          placeholder="Escreva seu texto..."
          value={card.descricao}
          autoGrow={true}
          onIonInput={(e) =>
            atualizarCard(index, {
              descricao: e.detail.value || ''
            })
          }
        />
        </IonCardContent>
      </IonCard>
    ))}
  </div>
      </IonContent>
    </IonPage>
  );
}
    
export default Home;