import { StyleSheet } from 'react-native';

const estilo = StyleSheet.create({
    // LAYOUT PRINCIPAL
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 10,
    },

    // TEXTO PADRÃO
    cor: {
        color: '#222',
        fontSize: 16,
        fontWeight: 'bold',
        textAlign: 'center',
    },

    // TITULO
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        margin: 15,
    },

    // BANNER (FIXO)
    bannerContainer: {
        width: '100%',
        height: 95,
        backgroundColor: '#4d50f3',
        flexDirection: 'column',
        alignItems: 'center',
        paddingHorizontal: 15,
        justifyContent: 'center',
        gap: 6,
        paddingTop: 12,
    },

    bannerImage: {
        width: 45,
        height: 40,
        borderRadius: 8,
    },

    bannerTitle: {
        fontSize: 20,
        color: 'white',
        fontWeight: 'bold',
    },

    // ScrollView vertical
    scrollVertical: {
        flex: 1,
        paddingVertical: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },

    itemCardVertical: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        backgroundColor: '#e0e0e0',
        marginVertical: 8,
        marginHorizontal: 10,
        width: 300,
        height: 140,
    },

    imagemCardVertical: {
        width: 90,
        height: 80,
        borderRadius: 10,
        marginBottom: 8,
    },

    // FlatList horizontal
    listaHorizontal: {
        paddingVertical: 10,
    },

    itemCardHorizontal: {
        justifyContent: 'center',
        alignItems: 'center',
        padding: 15,
        borderRadius: 12,
        backgroundColor: '#e0e0e0',
        marginVertical: 8,
        marginHorizontal: 12,
        width: 110,
        height: 140,
    },

    imagemCardHorizontal: {
        width: 90,
        height: 80,
        borderRadius: 10,
        marginBottom: 8,
    },
});

export default estilo;
