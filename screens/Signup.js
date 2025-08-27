import React,{useState, useEffect, useContext} from 'react';
import {ScrollView, Button, ImageBackground, View, Image, Text, ActivityIndicator, StyleSheet, Dimensions, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {Picker} from '@react-native-picker/picker';
import * as Animatable from 'react-native-animatable';

import MyInput from '../includes/MyInput';
import RMSContext from '../includes/RMSContext';

const Signup = ({ route, navigation }) => {
  const {checked, signup, states, sources, networks} = useContext(RMSContext);

  const [name, setName] = useState('');
  const [nameValid, setNameValid] = useState(false);
  const [lname, setLname] = useState('');
  const [lnameValid, setLnameValid] = useState(true);
  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(false);
  const [phone, setPhone] = useState('');
  const [phoneValid, setPhoneValid] = useState(true);
  const [password, setPassword] = useState('');
  const [passwordValid, setPasswordValid] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordValid, setConfirmPasswordValid] = useState(false);
  const [address, setAddress] = useState('');
  const [addressValid, setAddressValid] = useState(false);
  const [city, setCity] = useState('');
  const [cityValid, setCityValid] = useState(false);
  const [state, setState] = useState('');
  const [zip, setZip] = useState('');
  const [zipValid, setZipValid] = useState(false);
  const [network, setNetwork] = useState('');
  const [source, setSource] = useState('');

  const [sourcesArr, setSourcesArr] = useState([]);
  const [statesArr, setStatesArr] = useState([]);
  const [networksArr, setNetworksArr] = useState([]);

  const [send, setSend] = useState(true);

  useEffect( () => {
    const fetchData = async () =>{
      let data1 = await states();
      let data2 = await networks();
      let data3 = await sources();
      if(data1=='error' || data2=='error' || data3=='error') navigation.navigate("Login");
      else {
        setStatesArr(data1);
        setNetworksArr(data2);
        setSourcesArr(data3);
      }
    }
    fetchData();
  }, [])

  const handleSignup = async () =>{
    setSend(false);
    const response = await signup(name,lname,email,phone,password,confirmPassword,address,city,state,zip,network,source);
    if(response=='yes'){
      Alert.alert("Success!", "You are successfully registered, please login now!");
      navigation.navigate("Login");
    } else setSend(true);
  }

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style = {styles.container}>
      <View style = {styles.loginbox}>
          <View style = {styles.pageHeader}>
          <ImageBackground source={require("../../assets/images/bg-circle.png")} style={styles.bgimage}>
            <Image style = {styles.logo} resizeMode="stretch" source = {require("../../assets/images/rms-install-logo.png")}/>
          </ImageBackground>
          </View>

          <Animatable.View animation="slideInUp" style = {styles.logingwrap}>
            <Text style ={styles.title}>Sign Up</Text>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>First Name</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="user" size={20} />
            <MyInput style={styles.input} placeholder="First Name" 
              value={name} setValue={setName}
              errors={(val)=>setNameValid(val? false: true)} 
              rules='required|plain' 
            />
            </View>
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Last Name</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="user" size={20} />
            <MyInput style={styles.input} placeholder="Last Name" 
              value={lname} setValue={setLname} rules='plain' 
              errors={(val)=>setLnameValid(val? false: true)} 
            />
            </View>
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Email address</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="envelope" size={20} />
            <MyInput style={styles.input} placeholder="Your Email" 
              value={email} setValue={setEmail} keyboardType='email-address'
              errors={(val)=>setEmailValid(val? false: true)} 
              rules='required|email' autoComplete='email' 
            />
            </View>
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Phone</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="phone" size={20} />
            <MyInput style={styles.input} placeholder="Phone" 
              value={phone} setValue={setPhone} keyboardType='numeric'
              errors={(val)=>setPhoneValid(val? false: true)} autoComplete='tel' 
              rules='numeric|minLength:10|maxLength:10' 
            />
            </View>
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Password</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="lock" size={20} />
            <MyInput placeholder="Password" style={styles.input} 
                value={password} setValue={setPassword} secureTextEntry
                rules='required|minLength:6' 
                errors={(val)=>setPasswordValid(val? false: true)} 
              />
            </View>
            </View>  

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Confirm Password</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="lock" size={20} />
            <MyInput placeholder="Confirm Password" style={styles.input} 
                value={confirmPassword} setValue={setConfirmPassword} secureTextEntry
                rules={`required|same:${password}`}
                errors={(val)=>setConfirmPasswordValid(val? false: true)} 
              />
            </View>
            </View>  

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Street Address</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="map-marker" size={20} />
            <MyInput placeholder="Street Address" style={styles.input} 
                value={address} setValue={setAddress}
                rules='required' autoComplete='street-address'
                errors={(val)=>setAddressValid(val? false: true)} 
              />
            </View>
            </View> 

            <View style = {styles.formbox}>
            <Text style ={styles.label}>City</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="map-marker" size={20} />
            <MyInput placeholder="City" style={styles.input} 
                value={city} setValue={setCity} 
                rules='required'
                errors={(val)=>setCityValid(val? false: true)} 
              />
            </View>
            </View>  

            <View style = {styles.formbox}>
            <Text style ={styles.label}>State</Text> 
            <View style = {styles.formfield}>
            <Picker style={styles.selectcontrol} selectedValue={state} onValueChange={(itemValue, itemIndex) =>setState(itemValue)}>
              <Picker.Item key={1111} label='Select Your State' value={null} />
              {statesArr && statesArr.map((item, index)=>(
                <Picker.Item key={index} label={item.state_name} value={item.state_short} />
              ))}
            </Picker>
            </View>
            </View>   

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Zipcode</Text> 
            <View style = {styles.formfield}>
            <FontAwesome style={styles.icon} name="map-marker" size={20} />
            <MyInput placeholder="Zipcode" style={styles.input} 
                value={zip} setValue={setZip} 
                rules='required' autoComplete='postal-code'
                errors={(val)=>setZipValid(val? false: true)} 
              />
            </View>
            </View> 
            
            <View style = {styles.formbox}>
            <Text style ={styles.label}>Mobile networks</Text> 
            <View style = {styles.formfield}>
            <Picker style={styles.selectcontrol} prompt="Mobile Network" selectedValue={network} onValueChange={(itemValue, itemIndex) =>setNetwork(itemValue)}>
              <Picker.Item key={1111} label='Select Your Mobile Network' value={null} />
              {networksArr && networksArr.map((item, index)=>(
                <Picker.Item key={index} label={item.title} value={item.id} />
              ))}
            </Picker>
            </View> 
            </View>

            <View style = {styles.formbox}>
            <Text style ={styles.label}>Lead Source</Text> 
            <View style = {styles.formfield}>
            <Picker style={styles.selectcontrol} selectedValue={source} onValueChange={(itemValue, itemIndex) =>setSource(itemValue)}>
              <Picker.Item key={1111} label='How did you find us?' value={null} />
              {sourcesArr && sourcesArr.map((item, index)=>(
                <Picker.Item key={index} label={item.title} value={item.id} />
              ))}
            </Picker>
            </View>
            </View> 

            <View style = {styles.formbox}>
            {send? 
              <Button disabled={!(
                source && zipValid && state && emailValid && nameValid && phoneValid && 
                lnameValid && cityValid && addressValid && passwordValid && confirmPasswordValid && send
              )} onPress={handleSignup} color="#0b5ed7" title="Sign Up" />
              :
              <ActivityIndicator size="large" color='#0250d7' />
            }
            </View>

          </Animatable.View>  

          <View style = {styles.notuser}>
          <Text style ={styles.subtitle}>Already Have an Account?</Text>
          <Button onPress={()=>navigation.navigate('Login')} style={styles.btn2} color="#011928" title="Sign In" />
          </View>

    </View>
    </ScrollView>
  );
}

export default Signup;
const {height} = Dimensions.get("screen");
const height_logo = height * 0.35;

const styles = StyleSheet.create({
  
  container: {
      flex: 1,
      backgroundColor: '#f3f6f9',      
      width: '100%',
      paddingBottom:30,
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
        marginBottom:30,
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
        
        paddingTop:6,
        paddingBottom:6,
        paddingRight:10,
        paddingLeft:10,
        width:'100%',
        
    },
    btn2:{
      marginBottom:30,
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

    selectcontrol:{
      width:'100%',
      borderWidth:1,
      borderColor: '#666',
      borderRadius:5,
  },


    linkhere:{
        marginLeft:10,
    },
    
      title:{
        fontSize: 24,
        fontWeight: 'bold',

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
  

