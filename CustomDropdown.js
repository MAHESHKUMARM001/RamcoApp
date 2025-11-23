import { View, Text, FlatList, TextInput, TouchableOpacity, Alert, Modal, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import React, { createContext, useState ,useEffect} from 'react';
import DownIcon from '@expo/vector-icons/AntDesign';

export const ListItemValueContext = createContext();

export default function CustomDropdown({ Label, Labelstyle, ListItems, clickedItem, selectedcode,customDropDownStyle ,isCode,containerStyle,selectedValue}) {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState('');
  // Set the first value as the default when the component mounts or ListItems changes
  // useEffect(() => {
  //   if (ListItems && ListItems.length > 0) {
  //     const defaultValue = isCode
  //       ?  selectedcode||ListItems[0]?.code || ListItems[0]?.Code || ''
  //       :  selectedValue||ListItems[0]?.value || ListItems[0]?.Value || '';
  //     setSelectedItem(defaultValue);
  //     clickedItem(ListItems[0]); // Notify the parent about the default selection
  //   }
  // }, [ListItems, isCode]);

  useEffect(() => {
  if (ListItems && ListItems.length > 0 && !selectedItem) {
    const defaultValue = isCode
      ? selectedcode || ListItems[0]?.code || ListItems[0]?.Code || ''
      : selectedValue || ListItems[0]?.value || ListItems[0]?.Value || '';
    setSelectedItem(defaultValue);

    const defaultItem = isCode
      ? ListItems.find(item => (item.code || item.Code) === defaultValue)
      : ListItems.find(item => (item.value || item.Value) === defaultValue);

    if (defaultItem) clickedItem(defaultItem);
  }
}, [ListItems, isCode]);
//   useEffect(() => {
//   if (ListItems && ListItems.length > 0) {
//     let defaultValue;
//     let defaultItem;
//     if (isCode) {
//       defaultValue = selectedcode || ListItems[0]?.code || ListItems[0]?.Code || '';
//       defaultItem = ListItems.find(
//         item => (item.code || item.Code) === defaultValue
//       );
//     } else {
//       defaultValue = selectedValue || ListItems[0]?.value || ListItems[0]?.Value || '';
//       defaultItem = ListItems.find(
//         item => (item.value || item.Value) === defaultValue
//       );
//     }
//     setSelectedItem(defaultValue);
//     if (defaultItem) {
//       clickedItem(defaultItem);
//     }
//   }
//   // Only run when ListItems or selectedcode/selectedValue changes
// }, [ListItems, selectedcode, selectedValue, isCode]);
  const handleItemPress = (item) => {
    const selectedValue = isCode ? (item.code || item.Code) : (item.value || item.Value);
    setSelectedItem(selectedValue); // Update the selected item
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
                    {isCode &&
                    (
                      <FlatList
                      style={styles.flatlistview}
                      data={ListItems}
                      keyExtractor={(item,index) => index.toString()}
                      renderItem={({ item }) => (
                        <View style={styles.flatlistItem}>
                          <View style={{ width: '90%' }}>
                            <TouchableOpacity onPress={() => handleItemPress(item)}>
                              <Text style={styles.flatlisttext}>{item.code|| item.Code}</Text>
                            </TouchableOpacity>
                          </View>
                          <View style={{ width: '10%' }}>
                            <TouchableOpacity
                              style={styles.radioButton}
                              onPress={() => handleItemPress(item)}
                            >
                              {selectedItem === (item.code || item.Code) && <View style={styles.radioButtonSelected} />}
                            </TouchableOpacity>
                          </View>
                        </View>
                      )}
                    />
                    )
                     }
                    
                    {isCode === false &&
                    (
                      <FlatList
                      style={styles.flatlistview}
                      data={ListItems}
                      keyExtractor={(item,index) => index.toString()}
                      renderItem={({ item }) => (
                        <View style={styles.flatlistItem}>
                          <View style={{ width: '90%' }}>
                            <TouchableOpacity onPress={() => handleItemPress(item)}>
                              <Text style={styles.flatlisttext}>{item.value || item.Value}</Text>
                            </TouchableOpacity> 
                          </View>
                          <View style={{ width: '10%' }}>
                            <TouchableOpacity
                              style={styles.radioButton}
                              onPress={() => handleItemPress(item)}
                            >
                              {selectedItem === (item.value || item.Value) && <View style={styles.radioButtonSelected} />}
                            </TouchableOpacity>
                          </View>
                        </View>
                      )}
                    />
                    )
                     }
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
                value={isCode ? selectedcode : selectedValue} // Use the selectedItem state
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
    // flex: 1,
   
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
    // color:'#000'
    color:'#000000'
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
    color: '#000000',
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
    color: '#000000',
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