import React from 'react';
import { router } from 'expo-router';
import { View, TouchableOpacity, Text } from 'react-native';
import Estilo from '../styles/style';

export default function BotaoVoltar(){

    const voltar = () => {
        router.back();
    };

    return(
        <View>
            <TouchableOpacity style = {Estilo.botao} onPress={voltar}>
                <Text style = {Estilo.botaoText}>Voltar</Text>
            </TouchableOpacity>
        </View>
    );
}