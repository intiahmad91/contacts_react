import React, { useState, useContext, useEffect, useCallback } from 'react';
import {Pressable, Image, TouchableOpacity, ScrollView, ImageBackground,FlatList, View, Text, StyleSheet, Dimensions, ActivityIndicator, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import { useIsFocused } from "@react-navigation/native";
import Footer from './Footer';
import RNPickerSelect from 'react-native-picker-select';
import { Avatar, Button, Card, Title, Paragraph } from 'react-native-paper';


const LeftContent = props => <Avatar.Icon {...props} icon="folder" />

const UnitSelectionEOI = ({ route, navigation }) => {  
  const {user, getTasks, setRead, getLearning} = useContext(MyContext);
  const filter = [{'name':'Coming'},{'name':'New'},{'name':'Pending'},{'name':'Completed'}];
  const [allTasks, setAllTasks] = useState(null);
  const [allLearning, setAllLearning] = useState(null);
  const [allCategories, setAllCategories] = useState(filter);
  const [activeCategory, setActiveCategory] = useState({'name':'All'});
  const [Unread, setUnread] = useState(new Date().getTime());
  const [Refreshing, setRefreshing] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const isFocused = useIsFocused();
    const getMyTasks = async ()=>{
        let tasks = await getTasks(64);
        if(tasks!='error') setAllTasks(tasks);
    }
    const handleRefreshList=async()=>{
        setRefreshing(true);
        await getMyTasks();
        setRefreshing(false);
    }

    function getParsedDate(strDate){
        var strSplitDate = String(strDate).split(' ');
        var date = new Date(strSplitDate[0]);
        // alert(date);
        var dd = date.getDate();
        var mm = date.getMonth() + 1; //January is 0!
    
        var yyyy = date.getFullYear();
        if (dd < 10) {
            dd = '0' + dd;
        }
        if (mm < 10) {
            mm = '0' + mm;
        }
        date =  dd + "/" + mm + "/" + yyyy;
        return date.toString();
    }

    const dropdownOptions = [
      { label: 'Leads', value: 'leads' },
      { label: 'Follow-ups', value: 'followUps' },
    ];

    useEffect(()=>{
      if(isFocused){ 
        getMyTasks();
      }
      },[isFocused]);

  return (
    <>
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1 }}>
      <View style = {styles.container}>
      <View style = {styles.pageHeader}>      
      <View>
          <RNPickerSelect
            placeholder={{ label: 'Select Lead Stage', value: null }}
            items={dropdownOptions}
            onValueChange={(value) => setSelectedOption(value)}
            value={selectedOption}
            style={{
              inputIOS: styles.picker,
              inputAndroid: styles.picker,
              viewContainer: styles.pickerContainer,
            }}
          />
        </View>   
      </View>
      <View style = {styles.pagecontent}>
        
        <View>
            <View style = {styles.projectHead}>
                <Text style = {styles.projectTitle}>Coming Tasks</Text>
                <Text onPress={() => navigation.navigate('MyTasks')} style = {styles.viewAll}>View All</Text>
            </View>

            <View>
            
            <FlatList
                showsVerticalScrollIndicator={false}
                refreshing={Refreshing}
                onRefresh={handleRefreshList}
                data={allTasks}
                ListEmptyComponent={() => (
                  <View style={styles.items}>
                    <Text style={{ color: '#000' }}>No tasks to show</Text>
                  </View>
                )}
                renderItem={({ item }) => (
                  <Pressable onPress={() => navigation.navigate('TaskDetail', { item })}>
                    <View style={styles.itemContainer}>
                      <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{item.title.charAt(0)}</Text>
                      </View>
                      <View>
                        <Text style={styles.contactName}>{item.title} {item.extra_field_1}</Text>
                        <Text style={styles.contactNumber}>{getParsedDate(item.created_at)}</Text>
                      </View>
                      <View style={styles.closeicon}>
                        <Text style={{fontWeight: 'normal',fontSize:13,color:"#fff",marginBottom:10,backgroundColor:item.color_code,borderRadius:50,width:60,height:20,textAlign:'center'}}>{item.category_name}</Text>
                        <FontAwesome style={{fontWeight: 'normal',fontSize:15,color:item.read?"#000":"#000",marginLeft:25}} name="phone" />
                      </View>
                    </View>
                  </Pressable>
                )}
                keyExtractor={(item, index) => item.id.toString()} // Use toString() to ensure key is a string
              />
            </View>
 
        </View>
      </View>
      </View>
      
        
    </ScrollView>
    <Footer route={route} navigation={navigation} />
    </View>
    </>
  );
}

export default UnitSelectionEOI;
const {height} = Dimensions.get("screen");
const height_logo = height * 0.35;

const styles = StyleSheet.create({
  
container: {
  flex: 1,
  justifyContent:'flex-start',
  alignItems:'center',
  backgroundColor: '#f3f6f9',      
  width: '100%',
  paddingBottom:30,
  minHeight:712
},
pagecontent:{
  marginTop:5,
  marginLeft:20,
  marginRight:20,
  marginBottom:40,
  position:'relative',
  zIndex:10,
  width:'90%'
},
pagecontentduties:{
  marginLeft:20,
  marginRight:20,
  marginBottom:40,
  position:'relative',
  zIndex:10,
  width:'90%'
},
pagecontentlearning:{
  marginLeft:20,
  marginRight:20,
  marginBottom:40,
  position:'relative',
  zIndex:10,
  width:'90%'
},
lefticon:{
  position: 'absolute',
  background: '#0250D8',
  width: 48,
  height: 48,
  left: 20,
  top: 28,
},
textcenter:{
  textAlign:'center',
},
headerTitle:{
  position: 'absolute',
  width: '100%',
  top: 50,
  left: 0,
  right:0,
  textAlign:'center',
  fontFamily: 'Sofia Pro',
  fontStyle: 'normal',
  fontWeight: '400',
  fontSize: 20,
  lineHeight: 30,
  color: '#FFFFFF'
},
headersmallTitle:{
  position: 'absolute',
  width: '100%',
  top: 20,
  left: 0,
  right:0,
  textAlign:'center',
  fontFamily: 'Sofia Pro',
  fontStyle: 'normal',
  fontWeight: '400',
  fontSize: 14,
  lineHeight: 30,
  color: '#FFFFFF'
},
viewAll:{
  position: 'absolute',
  width: 55,
  height: 24,
  left: 306,
  top: 0,
  fontFamily: 'Sofia Pro',
  fontStyle: 'normal',
  fontWeight: '500',
  fontSize: 14,
  lineHeight: 24,
  textAlign: 'right',
  color: '#0250D8'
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
    width: '100%',
    height:100,
    padding:15
  },
  pill:{
    width:'auto',
    height:30,
    paddingVertical:5,
    marginHorizontal:5,
    paddingHorizontal:20,
    borderRadius:15,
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
  marginBottom:70,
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
  marginLeft:14
},
projectTitle:{
  fontFamily: 'Sofia Pro',
  fontStyle: 'normal',
  fontWeight: 'bold',
  fontSize: 16,
  color:'black'
},
items:{
    padding: 25,
    backgroundColor:'#fff',
    marginBottom:15,
    position:'relative',
    borderRadius:10,
    height:76
   
},
closeicon:{
    position:'absolute',
    top: 28,
    right: 15,
},

itemContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  padding: 15,
  borderWidth: 1,
  borderColor: '#0250D8',
  borderRadius:10,
  marginBottom:15
},

contactName: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#000',
},

contactNumber: {
  fontSize: 14,
  color: '#555',
},

avatar: {
  width: 50,
  height: 50,
  borderRadius: 25,
  marginRight: 15,
  backgroundColor: '#0250D8',
  justifyContent: 'center',
  alignItems: 'center',
},

avatarText: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#fff',
},


pickerContainer: {
  borderColor: '#ccc',
  borderWidth: 1,
  borderRadius: 8,
  padding: 5,
  marginBottom: 5,
},
picker: {
  fontSize: 16,
  color: '#333',
},



  });
  

