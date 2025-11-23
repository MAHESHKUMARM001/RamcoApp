import React from 'react';
import { Modal, View, Text, ActivityIndicator } from 'react-native';

const LoadingModal = ({ visible, message }) => {
  return (
    <Modal transparent animationType="fade" visible={visible}>
      <View className="flex-1 bg-black/40 justify-center items-center">
        <View className="bg-white p-6 rounded-2xl w-[80%] items-center shadow-lg">
          <ActivityIndicator size="large" color="#0073E6" />
          <Text className="mt-4 text-base text-center text-gray-700">{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

export default LoadingModal;
