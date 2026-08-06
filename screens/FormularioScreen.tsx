import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useEffect, useState } from 'react'

/*CREAR UNA APP QUE RECIBA NOMNBRE, EDAD Y PROFESION
CALCUAR EL SALARIO FINAL SI:
SI ES <25 => $500
SI ESTA ENTRE 25 Y 50 AÑOS => $1100
SI ES >50 => 1500
SI ES PROGRAMADO SE AÑADE UN BONO DE $300
SI ES MEDICO SE AGREGN UN 15% DEL SALARIO
OTRA PROFESION NO TIENE BONO
*/

export default function FormularioScreen() {

    const [nombre, setNombre] = useState('');
    const [edad, setEdad] = useState('');
    const [profesion, setProfesion] = useState('');
    const [ocultar, setocultar] = useState(false);

    useEffect(() => {
        if (isNaN(edad)) {
            setEdad(0)
        }
    }, [edad])



    function salario() {
        const edadN = parseInt(edad);
        const prof = profesion.toLowerCase();
        let salarioI = 0;
        let bono = 0;


        if (edadN < 25) {
            salarioI = 500;
        } else if (edadN >= 25 && edadN <= 50) {
            salarioI = 1100;
        } else if (edadN > 50) {
            salarioI = 1500;
        }


        if (prof === "programador") {
            bono = 300;
        } else if (prof === "medico") {
            bono = salarioI * 0.15;
        } else {
            bono = 0;
        }


        let salarioFinal = salarioI + bono;

        Alert.alert(
            "Cálculo de Salario",
            "Nombre: " + nombre +
            "\nSalario Base: $" + salarioI +
            "\nBono: $" + bono +
            "\nSalario Final: $" + salarioFinal
        );

        limpiar()
    }

    function limpiar() {
        setNombre(""),
        setEdad("0"),
        setProfesion("")
    }

    return (
        <View style={styles.container}>
            <Text>FormularioScreen</Text>

            <TextInput
                placeholder='Ingresar Nombre'
                style={styles.input}
                value={nombre}
                onChangeText={setNombre}
            />

            <TextInput
                placeholder='Ingresar Edad'
                style={styles.input}
                keyboardType='numeric'
                value={edad}
                onChangeText={setEdad}
            />

            <TextInput
                placeholder='Ingresar Profesion'
                style={styles.input}
                value={profesion}
                onChangeText={setProfesion}
            />

            <View style={{ flexDirection: 'row', alignItems: 'center', margin: 10 }}>
                <Text>Experiencia</Text>
                <Switch
                    value={ocultar}
                    onValueChange={() => setocultar(!ocultar)}
                />
            </View>

            {
                ocultar == true
                    ? <TextInput
                        placeholder='Cuenta tu experiencia'
                        multiline
                        style={{ width: "80%", height: 100, backgroundColor: "#ffffff", fontSize: 25, margin: 5 }}
                    />
                    : <Text>No Disponible Experiencia</Text>
            }

            <Button
                title='calcular'
                color={"green"}
                onPress={salario}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    input: {
        backgroundColor: "#e0c0c0",
        fontSize: 25,
        width: "80%",
        borderRadius: 15,
        margin: 5
    },
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
    },
})