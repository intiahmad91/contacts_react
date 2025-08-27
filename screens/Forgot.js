import React,{useState, useContext} from 'react';
import {Button, ImageBackground, View, Image, Text, StyleSheet, Dimensions, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import * as Animatable from 'react-native-animatable';

import MyInput from '../includes/MyInput';
import MyContext from '../includes/MyContext';

const Forgot = ({ route, navigation }) => {
  const {checked, forgotPassword} = useContext(MyContext);

  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(false);

  const handleForgot = async () =>{
    let response = await forgotPassword(email);
    console.log('got it', response);
    if(response=='yes'){
      Alert.alert('Email Sent!', 'We have sent you email to reset your password.');
      navigation.navigate('Login');
    }
  }

  return (
      <View style = {styles.loginbox}>
          <View style = {styles.pageHeader}>
          
          <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
            <Image style = {{width:100,height:100}} resizeMode="center" source = {require("../assets/images/logo-icon.png")}/>
            <Image style = {{width:200,height:60}} resizeMode="center" source = {require("../assets/images/logo-white.png")}/>
          </ImageBackground>
         
          </View>
          <Animatable.View animation="slideInUp" style = {styles.logingwrap}>
            <Text style ={styles.title}>Forgot Password</Text>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Email address</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="user-o" size={20} />
            <MyInput style={styles.input} placeholder="Your Email" 
                value={email} setValue={setEmail}
                errors={(val)=>setEmailValid(val? false: true)} 
                rules='required|email' 
              />
            </View>
            </View>        

            <View style = {styles.formbox}>
            <Button disabled={!emailValid} onPress={handleForgot} style={styles.btn} color="#0b5ed7" title="Send me Email" />
            </View>
            

          </Animatable.View>  

          <View style = {styles.notuser}>
            <Text style ={styles.subtitle}>Login into your accout</Text>
            <Button style={styles.btn2} color="#011928" onPress={()=>navigation.navigate('Login')} title="Login"  />
          </View>

    </View>
  );
}

export default Forgot;
//const {height} = Dimensions.get("screen");
//const height_logo = height * 0.35;

const styles = StyleSheet.create({
    loginbox: {
      flex: 1,
      backgroundColor: '#f3f6f9',      
      width: '100%',
    },
    pageHeader: {
        backgroundColor: '#0250d7',
        borderBottomRightRadius:15,
        borderBottomLeftRadius:15,
        alignItems: 'center',
        paddingBottom: 80,
        width: '100%',
        height:280,
        justifyContent: 'center',
      },
      notuser:{
        alignItems: 'center',
      },
      logingwrap: {
        backgroundColor: '#fff',
        borderRadius:15,
        marginLeft: 40,
        marginRight: 40,
        marginBottom:30,
        marginTop: -80,
        padding: 30,
        shadowColor: "#444",
        shadowOpacity: 0.30,
        shadowRadius: 3,
        elevation: 30,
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

    linkhere:{
        marginLeft:10,
    },
    
      title:{
        fontSize: 24,
        fontWeight: 'bold',
        color:'#000'
      },
      subtitle:{
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
        color:'#000'
      },
      bgimage:{
        resizeMode: 'cover',
        justifyContent: 'center',
        alignItems:'center',
        height:350,
        width:'100%',
      },
      label:{color:'#000'}

  });
  

