import React,{useContext, useEffect, useState} from 'react';
import {Pressable, View, Text, StyleSheet, Dimensions } from 'react-native';
import RNPickerSelect from 'react-native-picker-select';
import { useIsFocused } from "@react-navigation/native";

import MyContext from '../includes/MyContext';
import Loading from './Loading';

const CallStatus = ({ status, navigation,onValueChange }) => {
  const {getCallStatus} = useContext(MyContext);
  const [dropdownOptions, setDropdownOptions] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const isFocused = useIsFocused();

  useEffect(()=>{
    if(isFocused){ 
      fetchCategories()
      setSelectedOption(status);
    }
    },[isFocused]);

  
  const fetchCategories = async ()=>{
      let data = await getCallStatus();
      if(data!='error'){
        setDropdownOptions(data);
      } 
      else navigation.goBack();
  } 

  const handleValueChange = (value) => {
    setSelectedOption(value);
    if (onValueChange) {
      onValueChange(value);
    }
  }
  

  return (
    <RNPickerSelect
          placeholder={{ label: 'Call Status', value: null }}
          items={dropdownOptions}
          onValueChange={handleValueChange}
          value={selectedOption}
          style={{
            inputIOS: styles.picker,
            inputAndroid: styles.picker,
            viewContainer: styles.pickerContainer,
            iconContainer: {
              top: 10,
              right: 12,
            },
          }}
          useNativeAndroidPickerStyle={false}
          fixAndroidTouchableBug={true}
        />
   
  );
}

export default CallStatus;
const {height} = Dimensions.get("screen");
const height_logo = height * 0.35;

const styles = StyleSheet.create({
  
  container: {
      flex: 1,
      backgroundColor: '#f3f6f9',      
      width: '100%',
      paddingBottom:30,
    },
    headingbox:{
      flex:1,
      justifyContent: 'center',
      alignItems:'center',
      marginTop:5,
      paddingLeft:20,
      paddingRight:20,
    },
    pageHeader: {
        borderBottomRightRadius:15,
        borderBottomLeftRadius:15,
        paddingBottom: 0,
        width: '100%',
        height:90,
        padding:15
      },
      pageTitle:{
        fontSize: 24,
        fontWeight: 'bold',
        color:'#fff',
      },
      bgimage:{
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems:'center',
        height:350,
        width:'100%',
      },

      icon:{
        color:'#fff',
        marginTop:8,
      },
      row:{
        flex: 1,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
      },
      row2:{
        flex: 1,
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent:'center'
      },
      col40:{
        width: 90,
        marginLeft:15,
      },
      col60:{
        padding: 15,
      },
      col50:{ 
        width:'50%',
        padding:15,
      },
      col100:{
        width:'100%',
        padding:15,
      },
      userimg:{
        borderRadius:90,
        width:90,
        height:90,
        borderWidth:3,
        borderColor: '#fff',
        overflow: "hidden",
      },
      nameTitle:{
        color:'#ffff',
        fontSize:24,
      },
      userloc:{
        color:'#ffff',
        fontSize:16,
      },
      pagecontent:{
        marginTop:-100,
        marginLeft:20,
        marginRight:20,
        marginBottom:20,
        position:'relative',
        zIndex:10,
      },
      h3:{
        fontSize:18,
        color:'#333',
        fontWeight:'bold',
        textAlign:'center',
      },
      dashlink:{
        backgroundColor:'#fff',
        padding:15,
        borderRadius:10,
        shadowColor: "#444",
        shadowOpacity: 0.30,
        shadowRadius: 1,
        elevation: 10,
        width:'100%',
        height:135,
        alignItems:'center', 
        justifyContent:'center'
      },
      dashicon:{
        color:'#0e79be',
        fontSize:40,
        marginBottom:10,
      },
      pickerContainer: {
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 8,
        padding: 0,
        marginBottom: 5,
      },
      picker: {
        fontSize: 16,
        color: '#333',
      },

      pickerContainer: {
        borderRadius: 10,
        paddingHorizontal: 10,
      },

      picker: {
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
        fontSize: 16,
        color: '#000',
        width: 200, // Adjust width as needed
        textAlign:'center'
      },

  });
  

