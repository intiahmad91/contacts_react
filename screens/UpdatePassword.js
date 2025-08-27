import React, { useState, useContext } from 'react';
import {ScrollView, ImageBackground, ActivityIndicator, Button, View, Text, StyleSheet, Dimensions, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import MyInput from '../includes/MyInput';

const UpdatePassword = ({ route, navigation }) => {  
  const {updatePassword} = useContext(MyContext)

  const [send, setSend] = useState(true);

  const [password, setPassword] = useState('');
  const [passwordValid, setPasswordValid] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(false);
  
  const handlePasswordUpdate= async () =>{
    setSend(false);
    let res = await updatePassword(password);
    if(res=='yes'){
      Alert.alert('Success!', 'Password has been updated successfully!');
      navigation.navigate("Home");
    } else setSend(true);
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
            <Text style = {styles.projectTitle}>Change Password</Text>
            </View>

           

            <View style = {styles.formbox}>
            <Text style ={{color:'#000'}}>New Password</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="lock" size={20} />
            <MyInput placeholder="New Password" style={styles.input} 
                value={password} setValue={setPassword} secureTextEntry
                rules='required|minLength:6' 
                errors={(val)=>setPasswordValid(val? false: true)} 
              />
            </View>
            </View> 


            <View style = {styles.formbox}>
            <Text style ={{color:'#000'}}>Confirm Password</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="lock" size={20} />
            <MyInput placeholder="Confirm Password" style={styles.input} 
                value={confirmPassword} setValue={setConfirmPassword} secureTextEntry
                rules={`required|minLength:6|same:${password}`}
                errors={(val)=>setConfirmPasswordValid(val? false: true)} 
              />
            </View>
            </View> 

            <View style = {styles.formbox}>
              {send? 
                <Button disabled={!(passwordValid && confirmPasswordValid && send)} 
                onPress={handlePasswordUpdate} style={styles.btn} color="#0b5ed7" title="Update Password" />
                  :
                <ActivityIndicator size="large" color='#0250d7' />
              }
            </View>
          


          
        </View>
     
      
      </View>
  
    </ScrollView>
  );
}

export default UpdatePassword;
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
  

