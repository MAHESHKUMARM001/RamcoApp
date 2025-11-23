import { View, Text, Dimensions, ScrollView, TouchableOpacity, StyleSheet } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import CustomTextDatePicker from '../ReusableComponent/CustomTextDatePicker';

const OrderReceipt = () => {
    const [fromDate, setfromDate] = useState(new Date());

    const [openfromDate, setopenfromDate] = useState(false);

    const [toDate, settoDate] = useState(new Date());

    const [opentoDate, setOpentoDate] = useState(false);
    const { width, height } = Dimensions.get('window');
    return (
        <SafeAreaView className="flex-1 bg-gray-200">
            <ScrollView
                className="flex-1"
                showsVerticalScrollIndicator={false}
            >

                <View className="bg-[#FDBC00] h-40 rounded-b-3xl">
                    <View className="flex-row ml-6 mt-7 items-center">
                        <TouchableOpacity onPress={() => { }}>
                            <Text className="font-bold text-3xl ">{'<'}</Text>
                        </TouchableOpacity>
                        <Text className="ml-5 text-white font-bold text-2xl">Receipts</Text>
                    </View>
                </View>
                <View
                    className="mx-4 border rounded-3xl border-gray-300 bg-white mb-4 mt-[-60px]"
                    style={{ height: height - 170 }} // Adjust as needed
                >
                    <View className="flex-row mx-5 justify-between mt-3">
                        <View>
                            {/* <Text>From Date</Text> */}
                            <CustomTextDatePicker
                                label="From Date"
                                placeholder="Select your Date"
                                open={openfromDate}
                                mode="date"
                                date={fromDate}
                                setDate={setfromDate}
                                onPress={() => setopenfromDate(true)}
                                onClose={() => setopenfromDate(false)}
                                onConfirm={(selectedDate) => {
                                    setfromDate(selectedDate);
                                    setopenfromDate(false);
                                }}
                                textValue={fromDate.toDateString()}
                                textStyles={styles.input}
                                display="default"
                            />
                        </View>
                        <View>
                            <CustomTextDatePicker
                                label="To Date"
                                placeholder="Select your Date"
                                open={opentoDate}
                                mode="date"
                                date={toDate}
                                setDate={settoDate}
                                onPress={() => setOpentoDate(true)}
                                onClose={() => setOpentoDate(false)}
                                onConfirm={(selectedDate) => {
                                    settoDate(selectedDate);
                                    setOpentoDate(false);
                                }}
                                textValue={toDate.toDateString()}
                                textStyles={styles.input}
                                display="default"
                            />
                        </View>
                    </View>

                </View>
            </ScrollView>

        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    heading: {
        fontSize: 20,
        fontWeight: "bold",
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        // padding: 10,
        paddingTop:10,
        paddingBottom:10,
        paddingLeft:10,
        paddingRight:30,
        borderRadius: 5,
        fontSize: 16,
    },
});

export default OrderReceipt