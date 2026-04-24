import React from 'react';
import { ScrollView } from 'react-native';
import Item from './Item';

function Conteudo() {
  const paises = [
    {nome: "Brasil", habitantes: "210M", pib: "1.8 tri",
         bandeira: require('../img/brasil.png')},
    {nome: "Argentina", habitantes: "45M", pib: "500 bi",
         bandeira: require('../img/argentina.png')},
    {nome: "Uruguai", habitantes: "3.5M", pib: "60 bi",
         bandeira: require('../img/uruguai.png')},
    {nome: "Paraguai", habitantes: "7M", pib: "30 bi",
         bandeira: require('../img/paraguai.png')},
  ];

  return (
    <ScrollView contentContainerStyle={{paddingTop: 20, paddingBottom: 20}}>
      {paises.map((p, i) => (
        <Item 
          key={i}nomePais={p.nome}  habitantes={p.habitantes} pib={p.pib}
          bandeira={p.bandeira}
        />
      ))}
    </ScrollView>
  );
}
export default Conteudo;
