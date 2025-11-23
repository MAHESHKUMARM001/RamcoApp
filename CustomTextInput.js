import { View, Text, TextInput,StyleSheet } from 'react-native'
import React from 'react'

export default function CustomTextInput({ placeholder,
    value,
    OnChangeText,
    secureTextEntry,
    keyboardType,
    customStyle,
    label,
    labelStyle,
    editable,
    contextMenuHidden,
    maxLength,
    placeholderTextColor 
}) {
    
    return (
        <View style={{gap:10}}>
           { label && <Text style={[styles.label,labelStyle]}>{label}</Text>}
            <TextInput style={[styles.textInput,customStyle]}
            placeholder= {placeholder}
            onChangeText={OnChangeText}
            value={value}
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            editable={editable}
            contextMenuHidden={contextMenuHidden}
            maxLength={maxLength}
            placeholderTextColor={placeholderTextColor}
            />

        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'coloumn',
        alignItems: 'flex-start',
        marginVertical: 10,
        padding:5
    },
    textInput: {
        height: 40,
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
    },
    label: {
        fontSize: 14,
    },
})