import React from 'react';
import { View } from 'react-native';
import { estilos } from './src/styleSheet/estilos';
import Cabecalho from './src/Cabecalho';
import Conteudo from './src/Conteudo';
import Rodape from './src/Rodape';

function App() {
    return (
    <View style={estilos.fundo}>
     <Cabecalho 
  logo={require('./img/img_logo2.jpg')} 
  titulo="DSV MOBILE" 
  subtitulo="FUNDAMENTOS II"
/>

      <Conteudo/>
      <Rodape autor="Talissa Ebsen Teixeira" data="23/04/2026"/>
     </View>
   );   
  }
  export default App;

