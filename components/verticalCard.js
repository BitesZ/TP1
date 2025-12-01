import React from "react";
import { View, Text, ScrollView, Image, TouchableOpacity } from "react-native";
import estilo from "../styles/style";


export default function VerticalCard({data}){
    return (
        <View style={estilo.scrollVertical}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {data.map(item => (
                    <TouchableOpacity key={item.id} style = {estilo.itemCardVertical}>
                        <Image source={{uri: item.image}} style={estilo.imagemCardVertical}/>
                        <Text style={estilo.cor}>{item.title}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>
    );
}