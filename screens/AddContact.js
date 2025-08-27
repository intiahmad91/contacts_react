import React, { useState, useContext, useEffect } from 'react';
import {ScrollView, ImageBackground, TouchableOpacity, ActivityIndicator, Button, View, Text, StyleSheet, Dimensions, Alert, TextInput } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import { useIsFocused } from "@react-navigation/native";
import SweetAlert from 'react-native-sweet-alert';
import MyContext from '../includes/MyContext';
const AddContact = ({ route, navigation }) => {  
  const { addContact } = useContext(MyContext);

  const [send, setSend] = useState(true);
  const [first_name, setFirst_name] = useState('');
  const [first_nameValid, setFirst_nameValid] = useState(true);
  const [last_name, setLast_name] = useState('');
  const [email, setEmail] = useState('');
  const [emailValid, setEmailValid] = useState(true);
  const [last_nameValid, setLast_nameValid] = useState(true);
  const [Phone, setPhone] = useState('');
  const [PhoneValid, setPhoneValid] = useState(false);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) { 
    }
  }, [isFocused]);

  const handleAddContact = async () => {
    setSend(false);
    let res = await addContact(first_name, last_name, email, Phone);
    
    if (res === 'yes') {
      SweetAlert.showAlertWithOptions({
        title: 'Success!',
        subTitle: 'Contact added successfully',
        confirmButtonTitle: 'OK',
        confirmButtonColor: '#007aff',
        otherButtonTitle: 'Cancel',
        style: 'success',
        cancellable: true,
      });
      setFirst_name('');
      setLast_name('');
      setEmail('');
      setPhone('');
      navigation.navigate("Contacts");
    }
    setSend(true);
  }
 
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{flexGrow: 1}} keyboardShouldPersistTaps='handled' style={styles.container}>
      <View style={styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
        </ImageBackground>
      </View>

      <View style={styles.pagecontent}>
        <View style={styles.projectsbox}>
          <View style={styles.projectHead}>
            <Text style={styles.projectTitle}>Add New Contact</Text>
          </View>

          <View style={styles.formbox}>
            <Text style={styles.inputLabel}>First Name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="First Name"
                style={styles.input}
                value={first_name}
                onChangeText={setFirst_name}
              />
            </View>
          </View>

          <View style={styles.formbox}>
            <Text style={styles.inputLabel}>Last Name</Text>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Last Name"
                style={styles.input}
                value={last_name}
                onChangeText={setLast_name}
              />
            </View>
          </View>

          <View style={styles.formbox}>
            <Text style={styles.inputLabel}>Email</Text>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Email"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>

          <View style={styles.formbox}>
            <Text style={styles.inputLabel}>Phone</Text>
            <View style={styles.inputContainer}>
              <TextInput
                placeholder="Phone number"
                style={styles.input}
                value={Phone}
                onChangeText={setPhone}
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            {send ? (
              <TouchableOpacity
                disabled={!(first_name && last_name && Phone && email)}
                onPress={handleAddContact}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Add Contact</Text>
              </TouchableOpacity>
            ) : (
              <ActivityIndicator size="large" color="#0250d7" />
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export default AddContact;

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
    paddingRight:20,
    paddingLeft:20,
    width:'100%',
    borderWidth:1,
    borderColor: '#ddd',
    borderRadius:5,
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
    backgroundColor:'#007aff',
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
    backgroundColor:'#007aff',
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
    backgroundColor:'#007aff',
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
  formbox: {
    marginTop: 20,
  },
  inputLabel: {
    color: '#333',
    marginBottom: 5,
    fontSize: 16,
    fontWeight: 'bold',
  },
  inputContainer: {
    marginBottom: 15,
  },
  input: {
    color: '#333',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    fontSize: 16,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 5,
  },
  buttonContainer: {
    marginTop: 20,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007aff',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
