import React from 'react';
import { Text, View, Image } from 'react-native';
import { estilos } from './styleSheet/estilos';

function Cabecalho(props) {
    return (
        <View style={estilos.cabecalho}>
            <Image source={props.logo} style={estilos.cabImagem}/>
            <Text style={estilos.cabTitulo}>{props.titulo}</Text>  
            <Text style={estilos.cabSubTitulo}>{props.subtitulo}</Text>
        </View>
    );
}  
export default Cabecalho;