import { StyleSheet, Text, View, Button } from 'react-native';

import ExemploPermissao from './exemplos/exemplo1';        
import agendarLembrete from './exemplos/exemplo2';        
import ExemploNotificacaoPush from './exemplos/exemplo3';   
import ExemploOuvintes from './exemplos/exemplo4';   
import Camera from './exemplos/exemplo5';
import LeitorQR from './exemplos/exemplo6';
// import Mapa from './exemplos/exemplo7';

export default function App() {
  return (
    //ex1
    <ExemploPermissao /> 

    //ex2
    // <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    //   <Button title="Agendar lembrete" onPress={agendarLembrete} />
    // </View> 

    // ex3
    // <ExemploNotificacaoPush />

    // ex4
    // <ExemploOuvintes />

    // ex5
    // <Camera />

    // ex6
    // <LeitorQR />

    // ex7
    // <Mapa />
  )
}

const estilos = StyleSheet.create({
  centro: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  titulo: { fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
});
