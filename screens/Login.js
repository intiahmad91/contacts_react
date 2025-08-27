import React, {useState, useContext} from 'react';
import {Button, ImageBackground, TouchableOpacity, ScrollView, View, StyleSheet, Image, Text, Keyboard, ActivityIndicator } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import * as Animatable from 'react-native-animatable';

import MyContext from '../includes/MyContext';
import Loading from './Loading';
import MyInput from '../includes/MyInput';

const Login = ({ route, navigation }) => {
  const {checked, login} = useContext(MyContext)
  
  const [email, setEmail] = useState('intiahmad91@gmail.com');
  const [password, setPassword] = useState('demo2626');
  const [emailValid, setEmailValid] = useState(true);
  const [passwordValid, setPasswordValid] = useState(true);

  const [send, setSend] = useState(true);

  const handleLogin = async (e) => {
      setSend(false);
      Keyboard.dismiss();
      let res = await login(email, password);
      if(res=='error' || res=='failed')
        setSend(true);
  }
  
  if(!checked) return <Loading />

  return (
      <ScrollView  showsVerticalScrollIndicator={false} contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style = {styles.loginbox}>
          <View style = {styles.pageHeader}>
          
          <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
            <Image style = {{width:100,height:100}} resizeMode="center" source = {require("../assets/images/logo-icon.png")}/>
            <Image style = {{width:200,height:60}} resizeMode="center" source = {require("../assets/images/logo-white.png")}/>
          </ImageBackground>

          </View>
          <Animatable.View animation="slideInUp">
          <View style = {styles.logingwrap}>
            <Text style ={styles.title}>Sign In</Text>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Email address</Text> 
            <View style = {styles.formfield}>
              <FontAwesome style={styles.icon} name="user-o" size={20} />
              <MyInput style={styles.input} placeholder="Your Email" 
                value={email} setValue={setEmail}  keyboardType='email-address'
                errors={(val)=>setEmailValid(val? false: true)} 
                rules='required|email' 
              />
            </View>
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Password</Text> 
            <View style = {styles.formfield}>
              <FontAwesome style={styles.icon} name="lock" size={20} />
              <MyInput placeholder="Password" style={styles.input} 
                value={password} setValue={setPassword} secureTextEntry
                rules='required|minLength:4' 
                errors={(val)=>setPasswordValid(val? false: true)} 
              />
            </View>
            </View>         

            <View style = {styles.formbox}>
              {send? 
                <Button disabled={!(emailValid && passwordValid && send)} onPress={handleLogin} style={styles.btn} color="#0b5ed7" title="Login" />
                  :
                <ActivityIndicator size="large" color='#0250d7' />
              }
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>
            <TouchableOpacity style={styles.linkhere} onPress={()=>navigation.navigate('Forgot')}>
                <Text style={{color:'#000'}}>Forgot Password? Click Here</Text> 
            </TouchableOpacity>
            </Text> 
            
            </View>

          </View>  

          {/* <View style = {styles.notuser}>
            <Text style ={styles.subtitle}>Don’t Have an Account?</Text>
            <Button style={styles.btn2} color="#011928" onPress={()=>navigation.navigate('Signup')} title="Sign Up"  />
          </View> */}
          </Animatable.View>

    </ScrollView>
  );
}

export default Login;

  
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
  label:{
    color:'#000'
  },
  input: {
      
      paddingTop:6,
      paddingBottom:6,
      paddingRight:10,
      paddingLeft:10,
      width:'100%',
      color:'#000'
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
      color: '#000'
    },
    subtitle:{
      fontSize: 18,
      fontWeight: 'bold',
      marginBottom: 5,
    },
    logo:{
      width: '60%',
      height: '70%',
      marginTop: 30,
    },
    bgimage:{
      resizeMode: 'cover',
      justifyContent: 'center',
      alignItems:'center',
      height:350,
      width:'100%',
    },

});
