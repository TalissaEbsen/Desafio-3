import React from 'react';
import { Text, View, Image } from 'react-native';

function Item(props) {
  return (
    <View style={{
      backgroundColor: 'blue', marginTop: 10, height: 120, width: '100%',
      justifyContent: 'center', alignItems: 'center'
    }}>
      <Image source={props.bandeira} style={{width: 50, height: 30}}/>
      <Text style={{color: 'white'}}>País: {props.nomePais}</Text>
      <Text style={{color: 'white'}}>Habitantes: {props.habitantes}</Text>
      <Text style={{color: 'white'}}>PIB: {props.pib}</Text>
    </View>
  );
}
export default Item;
