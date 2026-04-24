import {StyleSheet} from 'react-native';
const estilos = StyleSheet.create({
    fundo: {
        flex: 1, backgroundColor: 'lightgray', marginTop: 0, 
        paddingHorizontal: 10, paddingVertical: 10,
    },
    cabecalho: {
        flex: 0.25, backgroundColor: 'darkred', flexDirection: 'column',
        borderTopStartRadius: 25, borderWidth: 1, borderColor: 'gray',
        borderTopEndRadius: 25, alignItems: 'center', 
        justifyContent: 'flex-start',
        paddingTop: 15,
        paddingBottom: 10,
     },

    cabImagem: {
        width: 100, height: 100, marginVertical: 10
    },

    cabTitulo: {
        color: 'white', fontSize: 30,
    },

    cabSubTitulo: {
        color: 'white', fontSize: 20, fontWeight: 'bold',
    },

    conteudo: {
        flex: 0.55, backgroundColor: 'white', 
    },
    rodape:{
        flex: 0.20, backgroundColor: 'darkred', flexDirection: 'row',
        justifyContent: 'space-around', alignItems: 'center',
         },

         rodAutor: {
            color: 'yellow', fontSize: 18, fontWeight: 'bold',
    }
}
);
export {estilos};