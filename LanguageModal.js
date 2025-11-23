import { View, Text, Modal, FlatList, TouchableOpacity } from 'react-native';
import React, { useState, useEffect } from 'react';
import LoadingModal from '../ReusableComponent/LoadingModal';
import AsyncStorage from '@react-native-async-storage/async-storage';
//import Icon from 'react-native-vector-icons/Ionicons';
import { Ionicons } from '@expo/vector-icons';
import apiCall from '../APIIntegeration/APICall';
import i18n from '../i18n';

const LanguageModal = ({ isLanguageModalVisible, setIsLanguageModalVisible }) => {
  const [isType, setIsType] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [retriveToken, setretriveToken] = useState(null);
  const [language, setLanguage] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('Please wait...');

  // ✅ Fetch stored language & set immediately
  const loadSavedLanguage = async () => {
    try {
      const savedLang = await AsyncStorage.getItem('AppLanguage');
      if (savedLang) {
        setIsType(savedLang);
        await fetchAndApplyTranslations(savedLang, false); // no modal for returning users
        // setIsLanguageModalVisible(false);
      }
      // else{
      //   setIsType('en-001');
      //   await fetchAndApplyTranslations(savedLang, false); // no modal for returning users
      //   setIsLanguageModalVisible(false);
      // }
    } catch (error) {
      console.log('Error loading saved language:', error);
    }
  };


  useEffect(() => {
    retriveData();
  }, []);

  useEffect(() => {
    if (retriveToken) {
      LanguageFetch();
      loadSavedLanguage();
    }
  }, [retriveToken]);

  const retriveData = async () => {
    try {
      const access_Token = await AsyncStorage.getItem('AccessToken');
      const role = await AsyncStorage.getItem('Role');
      const email = await AsyncStorage.getItem('UserId');
      setretriveToken(access_Token);
      setRole(role);
      setEmail(email);

    } catch (error) {
      console.log('retrive error', error);
    }
  };

  const LanguageFetch = async () => {
    setLoadingMessage('Fetching languages...');
    setLoading(true);
    try {
      const arrayFormat = JSON.stringify({
        procedureName: 'mobileapp_influencer_common_combo_sp',
        parameters: {
          ouid: '1',
          mobileNo: email,
          language: 'en-us',
          screenname: 'Language',
          filtertype: 'Test',
          code: 't',
          optional: role
        }
      });

      const response = await apiCall('postExecuteSp', arrayFormat, retriveToken);
      setLanguage(response.data.Recordset1 || []);
    } catch (err) {
      console.log('Language Fetch error', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchAndApplyTranslations = async (langCode, saveLang = true) => {
    setLoadingMessage('Applying translations...');
    setLoading(true);
    try {
      const access_Token = await AsyncStorage.getItem('AccessToken');
      const arrayFormat = JSON.stringify({
        procedureName: 'mobileapp_influencer_common_combo_sp',
        parameters: {
          ouid: '1',
          MobileNo: email,
          language: 'en-001',
          screenname: 'Language_Translation',
          filtertype: 'Test',
          code: 't',
          optional: role
        }
      });

      const response = await apiCall('postExecuteSp', arrayFormat, access_Token);
      const translationsForLang = response.data.Recordset1.filter(
        (item) => item.code === langCode
      );

      const translationsObj = {};
      translationsForLang.forEach((item) => {
        translationsObj[item.Addnl1] = item.Addnl2; // English key → Translated value
      });

      i18n.addResourceBundle(langCode, 'translation', translationsObj, true, true);
      await i18n.changeLanguage(langCode);

      if (saveLang) {
        await AsyncStorage.setItem('AppLanguage', langCode);
      }

    } catch (err) {
      console.log('Translation fetch error', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Modal
        animationType="slide"
        transparent={true}
        visible={isLanguageModalVisible}
        onRequestClose={() => setIsLanguageModalVisible(false)}
      >
        <View className="flex-1 justify-end items-center bg-[rgba(0,0,0,0.5)] bg-opacity-50">
          <View className="bg-white w-full rounded-t-3xl">
            <View className="flex-row justify-between py-4 px-6 border-b border-[#EAECF0]">
              <Text className="text-base font-semibold text-[#344054]">Choose Language</Text>
              <TouchableOpacity onPress={() => setIsLanguageModalVisible(false)}>
                <Ionicons name="close-circle-outline" size={24} color="#475467" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={language}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (

                <View className="flex-1 flex-col px-6 py-2 gap-3 bg-[#F8F9FC]">
                  <TouchableOpacity
                    className={`bg-[#FFFFFF] py-3 px-4 gap-4 rounded-lg ${isType === item.code ? 'bg-[#F5FAFF] border border-[#3097FF]' : ''
                      }`}
                    onPress={async () => {
                      setIsType(item.code);
                      await fetchAndApplyTranslations(item.code, true);
                      setIsLanguageModalVisible(false);
                    }}
                  >
                    <View className="flex-row items-center justify-center">
                      <View className="bg-[#F8F9FC] border border-[#EAECF5] rounded-lg p-2.5 w-[18%] items-center justify-center">
                        <Ionicons name="globe-outline" size={24} color="#363F72" />
                      </View>
                      <View className="flex-col items-start ml-2 justify-center w-[67%]">
                        <Text className="text-sm font-medium text-[#344054]">{item.value}</Text>
                      </View>
                      {
                        isType === '' || isType !== item.code ?
                          <View className="w-[15%] items-end justify-center" /> :
                          null
                      }
                      {
                        isType === item.code ?
                          <View className="w-[15%] items-end justify-center">
                            <Ionicons name="checkmark-circle-sharp" size={24} color="#12B76A" />
                          </View> : null
                      }
                    </View>
                  </TouchableOpacity>

                </View>

              )}
            />
            <View style={{ height: 100 }}>
            </View>
          </View>
        </View>
      </Modal>
      <LoadingModal visible={loading} message={loadingMessage} />
    </>
  );
};

export default LanguageModal;
