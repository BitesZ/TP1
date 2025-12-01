import React from "react";
import { View, FlatList, Text, TouchableOpacity, Image } from "react-native";
import estilo from "../styles/style";

export default function HorizontalCard({data}){
    return(
        <View style={estilo.listaHorizontal}>
            <FlatList 
                data={data}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity style={estilo.itemCardHorizontal}>
                        <Image 
                            source={{uri: item.image}}
                            style={estilo.imagemCardHorizontal}
                        />
                        <Text style={estilo.cor}>{item.title}</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
}
