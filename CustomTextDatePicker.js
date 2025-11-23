import { View, Text, TextInput, TouchableOpacity, Platform } from 'react-native';
import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

export default function CustomTextDatePicker({label, labelStyle, open, mode, date, setDate, onClose, onConfirm, onPress, placeholder, textValue, textStyles, display }) {

  const handleIOSConfirm = (event, selectedDate) => {
    if (selectedDate) {
      setDate(selectedDate);
      onConfirm(selectedDate);
    } else {
      onClose();
    }findFocusedRoute;
  };

  return (
    <View style={{ gap: 10 }}>
      <Text style={labelStyle}>{label}</Text>
      <TouchableOpacity onPress={onPress} >
        <TextInput style={textStyles} placeholder={placeholder} value={textValue} editable={false} />
        <FontAwesome name="calendar" size={20} color="#000" style={{ position: 'absolute', right: 10, top: 10 }} />
      </TouchableOpacity>
      {open && (
        <DateTimePicker
          mode={mode}
          onChange={(event, selectedDate) => {
            if (selectedDate) {
              setDate(selectedDate);
              onConfirm(selectedDate);
            } else {
              onClose();
            }
          }}
          display={display}
          value={date}
          style={{ width: 320, backgroundColor: "white" }}
        />
      )}
      
    </View>
  );
}