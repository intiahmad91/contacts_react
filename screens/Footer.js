import React, { useState, useContext, useEffect, useCallback } from 'react';
import {Pressable, Image, TouchableOpacity, ScrollView, ImageBackground,FlatList, View, Text, StyleSheet, Dimensions, ActivityIndicator, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import { useIsFocused } from "@react-navigation/native";
import { Avatar, Button, Card, Title, Paragraph } from 'react-native-paper';
const windowWidth = Dimensions.get('window').width;
const Footer = ({ route, navigation }) => {  
    const isFocused = useIsFocused();
    const {user, checked, logout, punchout,punchin,checkinout_status} = useContext(MyContext);
    const [MyState, setMyState] = useState(null);
    const [PunchIn, setPunchIn] = useState(false); 

    useEffect(()=>{
      if(isFocused){ 
        upState()
      }
      },[isFocused]);

    const upState = async ()=>{
      let resp = await checkinout_status();
      //console.log(resp);
      if(resp.message=='checkin'){
        setPunchIn(true);
      }else{
        setPunchIn(false);
      }
    }
    const handlePunchIn = async ()=>{
        setPunchIn(true);
        let punch = await punchin();
    }

    const handlePunchOut = async ()=>{
      Alert.alert('Punch-out Confirm', 'Are you sure you wanna Punch-out?', [
        { text: "Cancel", onPress: () => {}, style: "cancel"},
        { text: "Punch-out", onPress: ()=>handleePunchOut() }
      ] );
      
    }

    const handleePunchOut = async ()=>{
        setPunchIn(false)
        let punch = await punchout();
      
    }

    const handleMorePress = () => {
      navigation.openDrawer(); // Open the drawer
    };


  return (

    <View style={styles.footer}>
      <View style={styles.bgimage}>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Queued')}>
          <FontAwesome name="phone" size={30} color="#fff" />
          <Text style={styles.buttonText}>Call Queue</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => navigation.navigate('CallAnalytics')}>
          <FontAwesome name="bar-chart" size={30} color="#fff" />
          <Text style={[styles.buttonText, styles.homeButton]}>Analytics</Text>
        </Pressable>
        <Pressable style={[styles.button, styles.homeButtonContainer]} onPress={() => navigation.navigate('Home')}>
          <FontAwesome name="home" size={30} color="#fff" />
          <Text style={[styles.boldButtonText, styles.homeButton]}>Home</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Contacts')}>
          <FontAwesome name="address-book" size={30} color="#fff" />
          <Text style={styles.buttonText}>Contacts</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => navigation.navigate('Schedule')}>
          <FontAwesome name="ellipsis-h" size={30} color="#fff" />
          <Text style={styles.buttonText}>More</Text>
        </Pressable>
      </View>
    </View>
    
  );
}

export default Footer;
const {height} = Dimensions.get("screen");
const styles = StyleSheet.create({
  footer: {
    width: '100%',
    backgroundColor: '#009688',
  },
  bgimage: {
    resizeMode: 'cover',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  button: {
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 5,
  },
  boldButtonText: {
    color: '#fff',
    fontSize: 12,
    marginTop: 5,
    fontWeight: 'bold',
  },
  homeButtonContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  homeButton: {
    fontSize: 14, // Increase the font size for the home button
    marginTop: 5,
  },
});
