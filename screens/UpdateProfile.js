import React, { useState, useContext, useEffect } from 'react';
import {ScrollView, ImageBackground, Image,TouchableOpacity, ActivityIndicator, Button, View, Text, StyleSheet, Dimensions, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';

import MyContext from '../includes/MyContext';
import MyInput from '../includes/MyInput';
import { useIsFocused } from "@react-navigation/native";

const UpdateProfile = ({ route, navigation }) => {  
  const {updateProfile, getProfile} = useContext(MyContext);

  const [send, setSend] = useState(true);

  const [first_name, setFirst_name] = useState('');
  const [first_nameValid, setFirst_nameValid] = useState(true);
  const [last_name, setLast_name] = useState('');
  const [last_nameValid, setLast_nameValid] = useState(true);
  const [Phone, setPhone] = useState('');
  const [PhoneValid, setPhoneValid] = useState(false);
  const [ThisPost, setThisPost] = useState(null);
  const isFocused = useIsFocused();


  useEffect(()=>{
    if(isFocused){ 
      getThisPost();
    }
    },[isFocused]);

  const getThisPost = async ()=>{
      //console.log(route.params.postId);
        let post = await getProfile();
        console.log(post.profile.phone);
        setFirst_name(post.user.first_name)
        setLast_name(post.user.last_name)
        setPhone(post.profile.phone?post.profile.phone:'')
        if(post!='error'){
          setThisPost(post);
        } 
        
        else navigation.goBack();
  }  

  const handleProfileUpdate= async () =>{
    setSend(false);
    let res = await updateProfile(first_name, last_name, Phone);
    if(res=='yes'){
      Alert.alert('Success!', 'Profile has been updated successfully!');
      //navigation.navigate("Home");
    }
    setSend(true);
  }
 
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style = {styles.container}>
     <View style = {styles.pageHeader}>      
      <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
      </ImageBackground>
      </View>

      <View style = {styles.pagecontent}>
        <View style = {styles.projectsbox}>
          <View style = {styles.projectHead}>
            <Text style = {styles.projectTitle}>{first_name}'s Profile</Text>
            </View>

            <View style = {styles.formbox}>
            <Text style ={{color:'#000'}}>First Name</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="user" size={20} />
            <MyInput placeholder="First Name" style={styles.input} 
                value={first_name} setValue={setFirst_name}
                rules='required|minLength:3' 
                errors={(val)=>setFirst_nameValid(val? false: true)} 
              />
            </View>
            </View> 


            <View style = {styles.formbox}>
            <Text style ={{color:'#000'}}>Last Name</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="user" size={20} />
            <MyInput placeholder="Last Name" style={styles.input} 
                value={last_name} setValue={setLast_name}
                rules='required|minLength:3' 
                errors={(val)=>setLast_nameValid(val? false: true)} 
              />
            </View>
            </View>


            <View style = {styles.formbox}>
            <Text style ={{color:'#000'}}>Phone</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="phone" size={20} />
            <MyInput placeholder="Phone number" style={styles.input} 
                value={Phone} setValue={setPhone}
                rules={`required|minLength:10|maxLength:15`}
                errors={(val)=>setPhoneValid(val? false: true)} 
              />
            </View>
            </View> 

            <View style = {styles.formbox}>
              {send? 
                <Button disabled={!(first_nameValid && last_nameValid && PhoneValid && send)} 
                onPress={handleProfileUpdate} style={styles.btn} color="#0b5ed7" title="Update Profile" />
                  :
                <ActivityIndicator size="large" color='#0250d7' />
              }
            </View>
          


          
        </View>
     
      
      </View>
  
    </ScrollView>
  );
}

export default UpdateProfile;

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
  width: '100%',
  height:0,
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
input: {
  color:'#000',
  paddingTop:6,
  paddingBottom:6,
  paddingRight:10,
  paddingLeft:10,
  width:'100%',
  
},
icon:{
  marginLeft: 10,
  marginTop: 8,
  color:"#999"
},    
formfield:{
  flexDirection: 'row',
  width:'100%',
  borderWidth:1,
  borderColor: '#ddd',
  borderRadius:5,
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

btn:{
  backgroundColor:'#4caf50',
  color:'#fff',        
  paddingLeft:25,
  paddingRight:25,
  paddingTop:15,
  paddingBottom:15,
  borderRadius:5,
  textAlign:'center',
  fontSize:16,
  fontWeight:'700',
},


userdashinfo:{
  width:'100%',
  marginTop:40,
  justifyContent: 'center',
  alignItems:'center', 
  flexDirection: 'row',
},      
pagecontent:{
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








  });
  