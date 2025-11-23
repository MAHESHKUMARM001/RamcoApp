import { View, Text, FlatList, TextInput, TouchableOpacity, Alert, Modal, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import React, { createContext, useState ,useEffect} from 'react';
import DownIcon from '@expo/vector-icons/AntDesign';

export const ListItemValueContext = createContext();

export default function CustomDropdownV1({ 
    Label, 
    Labelstyle, 
    ListItems,
    clickedItem,
    selectedcode,
    customDropDownStyle ,
    isCode,
    containerStyle,
    selectedValue,
    displayField = 'value' ,// Default to 'value' if not provided
    valueField = 'Code' // Default to 'code' if not provided
}) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

useEffect(() => {
  if (!ListItems || ListItems.length === 0) return;

  // Determine the selected value based on props
  const currentValue = selectedcode || selectedValue;

  // Find item that matches selected value
  const defaultItem = ListItems.find(
    (item) => String(item[valueField]) === String(currentValue)
  ) || ListItems[0]; // Fallback to first item

  setSelectedItem(defaultItem);

  // Auto-click default on first render (optional, can skip this)
  if (currentValue === undefined || currentValue === null || currentValue === '') {
    clickedItem(defaultItem);
  }
}, [ListItems, selectedcode, selectedValue, valueField]);

  const handleItemPress = (item) => {
    // const selectedValue = isCode ? (item.code || item.Code) : (item.value || item.Value);
    //   const selectedValue = item[valueField];
    setSelectedItem(item); // Update the selected item
    setModalVisible(false); // Close the modal
    clickedItem(item); // Call the callback to update the parent state
    
  };

  return (
    
    
        <View style={[styles.centeredView, containerStyle]}>
          <Modal
            animationType="slide"
            transparent={true}
            visible={modalVisible}
            onRequestClose={() => setModalVisible(false)}
          >
            <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
              <View style={styles.modalBackground}>
                <TouchableWithoutFeedback>
                  <View style={styles.modalView}>
                    <Text style={styles.modalText}>{Label}</Text>
                  
                      <FlatList
                      style={styles.flatlistview}
                      data={ListItems}
                      keyExtractor={(item,index) => index.toString()}
                      renderItem={({ item }) => (
                        <View style={styles.flatlistItem}>
                          <View style={{ width: '90%' }}>
                            <TouchableOpacity onPress={() => handleItemPress(item)}>
                              <Text style={styles.flatlisttext}>{item[displayField]}</Text>
                            </TouchableOpacity> 
                          </View>
                          <View style={{ width: '10%' }}>
                            <TouchableOpacity
                              style={styles.radioButton}
                              onPress={() => handleItemPress(item)}
                            >
                              {String(selectedItem?.[valueField])  === String(item[valueField] )&& <View style={styles.radioButtonSelected} />}
                            </TouchableOpacity>
                          </View>
                        </View>
                      )}
                    />
             
                  </View>
                </TouchableWithoutFeedback>
              </View>
            </TouchableWithoutFeedback>
          </Modal>
          <View style={styles.textDropDownEnclose}>
            <Text style={Labelstyle}>{Label}</Text>
            <TouchableOpacity style={[styles.dropDownEnclose,customDropDownStyle]} onPress={() => setModalVisible(true)}>
              <TextInput
                placeholder={Label}
                editable={false}
                value={selectedItem ? selectedItem[displayField] : ''} // Use the selectedItem state
                style={styles.textInput}
              />
              <DownIcon style={styles.downIcon} name="down" size={20} />
            </TouchableOpacity>
          </View>
        </View>

  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
   
  },
  flatlistview: {
    margin: 5,
  },
  flatlistItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  flatlisttext: {
    // marginBottom: 5,
    fontSize:16,
    color:'#000'
    // color:'#fff'
    // fontWeight: '700',
  },
  radioButton: {
    height: 24,
    width: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#1f4788',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#1f4788',
  },
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalView: {
    // backgroundColor: '#1f1f1f',
    backgroundColor: '#ffffff',
    borderRadius: 10,
    padding: 15,
    // shadowColor: '#000',
    // shadowOffset: {
    //   width: 0,
    //   height: 2,
    // },
    // shadowOpacity: 0.25,
    // shadowRadius: 4,
    // elevation: 5,
    width: '90%',
    maxHeight:'70%'
    // height:'auto',
  },
  modalText: {
    // marginBottom: 15,
    // textAlign: 'center',
     fontSize: 18,
    fontWeight: 'bold',
    // color: '#fff',
    color: '#000',
    marginBottom: 10,
    textAlign: 'center',
  },
  dropDownEnclose: {
    width: '100%',
    borderWidth: 0,
    borderBottomWidth: 1,
    borderColor: '#9b9ea2',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 0,
  },
  textInput: {
    flex: 1,
    marginRight: 10,
    fontSize: 16,
    color: '#000',
    // fontWeight: '700',
  },
  downIcon: {
    marginRight: 10,
  },
  textDropDownEnclose: {
    width: '100%',
    flexDirection: 'column',
    // bottom:0
  },
});