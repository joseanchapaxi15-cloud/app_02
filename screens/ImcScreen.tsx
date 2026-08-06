import { useState } from 'react';
import { StyleSheet, Text, View, ImageBackground, TextInput, TouchableOpacity, Image, Alert } from 'react-native';

export default function ImcScreen() {
    const [peso, setpeso] = useState(0);
    const [altura, setaltura] = useState(0);

    //Funcion para calcular el IMC
    function calcularImc() {
        let imc = peso / (altura ** 2);

        let clasificacion = "";

        if (imc < 18.5) {
            clasificacion = "Bajo peso";
        } else if (imc >= 18.5 && imc < 25) {
            clasificacion = "Peso saludable";
        } else if (imc >= 25 && imc < 30) {
            clasificacion = "Sobrepeso";
        } else {
            clasificacion = "Obesidad";
        }
        Alert.alert(
            "Resultado del IMC",
            "Tu IMC es: " + imc.toFixed(1) + "\nEstado: " + clasificacion
        );
    }

    return (
        <ImageBackground
            source={require("../assets/images/persona4.jpg")}
            style={styles.container}>

            <TextInput
                placeholder='Ingresa peso en kg'
                style={styles.input}
                onChangeText={(texto) => setpeso(+texto)}
            />

            <TextInput
                placeholder='Ingresa altura en m'
                style={styles.input}

                onChangeText={(texto) => setaltura(+texto)}
            />


            <TouchableOpacity style={styles.btn} onPress={calcularImc}>
                <View style={{ flexDirection: 'row-reverse', alignItems: 'center' }}>
                    <Text style={{ fontSize: 25 }}>CALCULAR</Text>
                    <Image
                        style={styles.img}
                        source={require("../assets/images/aumento-de-peso.png")}
                    />
                </View>
            </TouchableOpacity>

        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    btn: {
        backgroundColor: '#7de7a5',
        width: "50%",
        height: 80,
        borderRadius: 10,
        justifyContent: 'center',
    },
    img: {
        width: 60,
        height: 60
    },
    input: {
        backgroundColor: "rgba(253, 253, 253, 0.45)",
        fontSize: 30,
        width: "80%",
        height: 70,
        margin: 10,
        borderColor: 'rgb(82, 6, 6)',
        borderWidth: 3,
        borderRadius: 20,
        paddingHorizontal: 20
    },
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#666',
    },
});