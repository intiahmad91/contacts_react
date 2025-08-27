import React, { useState, useEffect, useContext } from 'react';
import {FlatList, Keyboard, ScrollView, Modal, Pressable, Linking, ActivityIndicator, TextInput, Button, ImageBackground, TouchableOpacity, View, Text, StyleSheet, Dimensions } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import MyInput from '../includes/MyInput';
import MapView from 'react-native-maps';

const Maps = ({ route, navigation }) => {  

  return (
    <View style = {styles.container}>
     <View style = {styles.pageHeader}>      
      <ImageBackground source={require("../../assets/images/bg-circle.png")} style={styles.bgimage}>
              
      </ImageBackground>
      </View>


      <View style = {styles.pagecontent}>
        <View style = {styles.projectsbox}>
          <View style = {styles.projectHead}>
            <Text style = {styles.projectTitle}>Project #43</Text>
          </View>
          <View style = {styles.projectinfo}>
            <MapView
               // remove if not using Google Maps
              style={styles.map}
              region={{
                latitude: 37.78825,
                longitude: -122.4324,
                latitudeDelta: 0.015,
                longitudeDelta: 0.0121,
              }}
            >
     </MapView>
          </View>
        </View>  
      </View>
    </View>
  );
}

export default Maps;

const {height} = Dimensions.get("screen");
const height_logo = height * 0.35;

const styles = StyleSheet.create({
  
container: {
  flex: 1,
  backgroundColor: '#f3f6f9',      
  width: '100%',
  paddingBottom:30,
},
textcenter:{
  textAlign:'center',
},
headingbox:{
  flex:1,
  flexDirection: 'row',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  marginTop:30,
  paddingLeft:20,
  paddingRight:20,
},
pageHeader: {
    backgroundColor: '#0250d7',
    borderBottomRightRadius:15,
    borderBottomLeftRadius:15,
    paddingBottom: 80,
    width: '100%',
    height:130,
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
formbox: {
  marginTop:20,
},
formfield:{
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
},
input: {        
    paddingTop:6,
    paddingBottom:6,
    paddingRight:20,
    paddingLeft:20,
    width:'100%',
    borderWidth:1,
    borderColor: '#ddd',
    borderRadius:5,
    backgroundColor:'#fff',
    
},
formbtn:{
  backgroundColor:'#4caf50',
  color:'#fff',        
  paddingLeft:15,
  paddingRight:15,
  paddingTop:9,
  paddingBottom:9,
  width:'35%',
  borderRadius:5,
  flexDirection: 'row',
},
icon:{
  color:'#fff',
  marginTop:8,
},
userdashinfo:{
  width:'100%',
  marginTop:40,
  justifyContent: 'center',
  alignItems:'center', 
  flexDirection: 'row',
},      
pagecontent:{
  marginTop:-60,
  marginLeft:20,
  marginRight:20,
  marginBottom:100,
  position:'relative',
  zIndex:10,
},
h3:{
  fontSize:18,
  color:'#333',
  fontWeight:'bold',
  textAlign:'center',
},      
topbtn:{
  backgroundColor:'#4caf50',
  color:'#fff',        
  paddingLeft:25,
  paddingRight:25,
  paddingTop:10,
  paddingBottom:10,
  flexDirection: 'row',
  flexWrap: 'wrap',     
  borderRadius:5,
},
linktext:{
  color:'#fff',
  fontSize:18,
  fontWeight:'bold',
},
linkicon:{
  color:'#fff',
  fontSize:22,
  marginRight:5,
},


projectsbox:{
  backgroundColor:'#fff',
  padding:20,
  borderRadius:10,
  marginBottom:30,
  shadowColor: "#444",
  shadowOpacity: 0.30,
  shadowRadius: 1,
  elevation: 10,
  width:'100%',
},

projectHead:{
  flexDirection: 'row',
  justifyContent: 'flex-start',
  borderBottomWidth:1,
  borderColor:'#eee',
  paddingBottom:8,
  marginBottom:8,
},
projectTitle:{
  color:'#0176c6',
  fontSize:24,  
  alignSelf: 'flex-start' 
},
droplinks:{
  backgroundColor:'#eee',
  color:'#555',
  alignSelf: 'flex-end',
  width:30,
  height:30,
  borderRadius:30,
  alignItems:'center',
  marginLeft:20,  
},
dropicon:{
  color:'#777',
  fontSize:18,
  fontWeight:'bold',
  lineHeight:30,
},
greentext:{
  color:'#06c503',
  fontWeight:'700',
},
infotext:{
  color:'#f68901',
  fontWeight:'700',
},
textlink:{
  color:'#0176c6',
},

projectinfo:{
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
  marginTop:10,
},
textleft:{
  color:'#000',
  width:'35%',
  paddingRight:10,
},
textright:{
  color:'#515151',
  width:'65%',
},
editlink:{  
  
},
editicon:{
  color:'#fff',
  fontSize:16,
  backgroundColor:'#0250d7',
  borderRadius:5,
  alignItems:'center',
  width:24,
  height:24,
  textAlign:'center',
  lineHeight:24,
  marginLeft:10,
},


icon2:{
  color:'#909090',
  marginRight:8,
  fontSize:16,
},
text:{
  color:'#0250d7',
  fontSize:14,
},
h5:{
  fontSize:14,
  fontWeight:'bold',
  color:'#fff',
},
userbuttons:{
  flexDirection: 'row',
  flexWrap: 'wrap',
  alignItems: 'flex-start',
},
btnstaff:{
  backgroundColor:'#4caf50',
  color:'#fff',        
  paddingLeft:15,
  paddingRight:15,
  paddingTop:10,
  paddingBottom:10,
  marginRight:10,
  marginTop:15,
  flexDirection: 'row',
  flexWrap: 'wrap',     
  borderRadius:5,
  shadowColor: "#4caf50",
  shadowOpacity: 0.70,
  shadowRadius: 2,
  elevation: 8,
},
btnprimary:{
  backgroundColor:'#0176c6',
  color:'#fff',        
  paddingLeft:10,
  paddingRight:10,
  paddingTop:10,
  paddingBottom:10,
  marginRight:8,
  marginTop:15,
  flexDirection: 'row',
  flexWrap: 'wrap',     
  borderRadius:5,
  shadowColor: "#0176c6",
  shadowOpacity: 0.70,
  shadowRadius: 2,
  elevation: 8,
},
btnicon:{
  color:'#fff',
  fontSize:16,
  fontWeight:'bold',
  marginRight:8,
},



modalcontent:{
  padding:30,
},

buttonClose: {
  backgroundColor: "#f4543c",
  position:'absolute',
  right:0,
  padding:10,
  width:36,
  height:36,
  borderRadius:30,
  alignItems: 'center',
},
closeicon: {
  color: "white",
  fontWeight: "bold",
  textAlign: "center",
  fontSize:16,
},
modalText:{
  fontSize:24,
  fontWeight: "bold",
  color:'#000',
}, 
modalText2:{
  fontSize:18,
  color:'#666',
  marginBottom:30,
}, 

modalbox:{
  marginBottom:30,
},
modalTitle:{
  fontSize:24,
  color:'#0071c4',
},

infobox:{
  backgroundColor:'#fff3cd',
  padding:15,
  borderRadius:5,
  marginTop:20,
  marginBottom:15,
},

infotext:{
  color:'#856404',
  fontSize:16,
  fontWeight:'700',
},
formbox: {
  marginTop:20,
},
input: {  
  paddingTop:6,
  paddingBottom:6,
  paddingRight:10,
  paddingLeft:10,
  width:'100%',
  
},
formfield:{
  flexDirection: 'row',
  width:'100%',
  borderWidth:1,
  borderColor: '#ddd',
  borderRadius:5,
},

selectcontrol:{
      width:'100%',
      borderWidth:1,
      borderColor: '#666',
      borderRadius:5,
},



  });
  

