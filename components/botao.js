import React from 'react';
import { router } from 'expo-router';
import { View, TouchableOpacity, Text } from 'react-native';
import Estilo from '../styles/style';

export default function Botao(){

    const home = () => {
        router.push('/home');
    };

    return(
        <View>
            <TouchableOpacity style = {Estilo.botao} onPress={home}>
                <Text style = {Estilo.botaoText}>Ir para Home</Text>
            </TouchableOpacity>
        </View>
    );
}