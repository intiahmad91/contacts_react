import React, { useState, useContext, useEffect, useCallback } from 'react';
import {Pressable, TouchableOpacity, ScrollView, ImageBackground,FlatList, View, Text, StyleSheet, Dimensions, ActivityIndicator, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import { useIsFocused } from "@react-navigation/native";
import { Avatar, Button, Card, Title, Paragraph } from 'react-native-paper';
import Footer from './Footer';

const LeftContent = props => <Avatar.Icon {...props} icon="folder" />

const MyTasks = ({ route, navigation }) => {  
  const {user, getTasks, setRead} = useContext(MyContext);
  const filter = [{'name':'Comming'},{'name':'New'},{'name':'Pending'},{'name':'Completed'}];
  const [allTasks, setAllTasks] = useState(null);
  const [allCategories, setAllCategories] = useState(filter);
  const [activeCategory, setActiveCategory] = useState({'name':'All'});
  const [Unread, setUnread] = useState(new Date().getTime());
  const [Refreshing, setRefreshing] = useState(false);
  const isFocused = useIsFocused();
    
    const getMyTasks = async ()=>{
        let tasks = await getTasks('tasks');
        //console.log(tasks);
        if(tasks!='error') setAllTasks(tasks);
        else navigation.goBack();
    }
    
    const updateRead = async (id, read)=>{
        await setRead(id, !read);
        let upNotify = allTasks;
        let f = upNotify.list.findIndex(item=> item.id==id);
        upNotify.list[f].read = !read;
        setAllTasks(upNotify);
        setUnread(new Date().getTime());
        navigation.navigate('Task', {'postId':id, 'type':'my tasks'});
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

    useEffect(()=>{
      if(isFocused){ 
        getMyTasks();
      }
      },[isFocused]);

  return (
    <View style={{flex: 1}}>
    <ScrollView>
      <View style = {styles.container}>
      
      <View style = {styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
        </ImageBackground>
      </View>

      <View style={{height:30,marginTop:-40}}>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
        {allCategories && allCategories.map((item,index)=>(
          <TouchableOpacity key={index} style={{...styles.pill,backgroundColor: activeCategory?.name==item.name?'#ff8000':'#fff'}} onPress={() => setActiveCategory(item)}>
            <Text style={{fontSize:14,fontWeight:'bold',color: activeCategory?.name==item.name?'#fff':'#000'}}>{item.name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      </View>
      <View style = {styles.pagecontent}>
        
        <View>

            <View>
            
            <FlatList showsVerticalScrollIndicator={false}
                extraData={activeCategory}
                refreshing={Refreshing}
                onRefresh={handleRefreshList}
                data={
                    activeCategory.name=='New'?allTasks?.list.filter((fl)=>!fl.read):
                    activeCategory.name=='Pending'?allTasks?.list.filter((fl)=>fl.status!='completed'):
                    activeCategory.name=='Completed'?allTasks?.list.filter((fl)=>fl.status=='completed'):
                    allTasks?.list
                }
                ListEmptyComponent={()=>(
                    <View style = {styles.items}>
                        <Text style={{color:'#000'}}>No tasks to show</Text>
                    </View>
                )}
                renderItem={({item})=>(
                    <Pressable onPress={() => updateRead(item.id, item.read)}>
                        <View style = {{...styles.items}}>
                            <View style={styles.lefticon}>
                                <FontAwesome style={{fontSize:25,color:item.read?"#0250D8":"#0250D8"}} name={item.read?"envelope-open":"clipboard"} />
                            </View>
                            <Text style={{fontWeight: 'bold',width:'92%',color:'#000',fontFamily: 'Sofia Pro',left:40}}>{item.message}</Text>
                            <View style={{top:0}}>
                            <FontAwesome style={{color:item.read?"#bbb":"#bbb",left:40,top:0}} name="calendar" />
                            <Text style={{fontSize:9,color:'#bbb',fontFamily: 'Sofia Pro',left:60,top:0,position:'absolute' }}>{getParsedDate(item.dated)}</Text>
                            </View>
                            <View style={styles.closeicon}>
                                <FontAwesome style={{fontWeight: 'normal',fontSize:20,color:item.read?"#0250D8":"#0250D8"}} name={item.read?"chevron-right":"chevron-right"} />
                            </View>
                        </View>
                    </Pressable>
                )}
                keyExtractor={(item,index) => item.id}
            />
            </View>
 
        </View>
      </View>
      
      
      </View>
      
    </ScrollView>
    <Footer route={route} navigation={navigation} />
    </View>
  );
}

export default MyTasks;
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
},
pagecontent:{
  marginTop:40,
  marginLeft:20,
  marginRight:20,
  marginBottom:80,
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
  width: 304,
  top: 60,
  left: 20,
  fontFamily: 'Sofia Pro',
  fontStyle: 'normal',
  fontWeight: '400',
  fontSize: 20,
  lineHeight: 30,
  color: '#FFFFFF'
},
headersmallTitle:{
  position: 'absolute',
  width: 304,
  top: 40,
  left: 20,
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
  position: 'absolute',
  width: 375,
  height: 178,
  left: 0,
  top: 0,
  background: '#0250D8'
},
pageHeader: {
  backgroundColor: '#0250d7',
  paddingBottom: 0,
  width: '100%',
  height:50,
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
    marginBottom:10,
    position:'relative',
    borderRadius:10,
    height:76
   
},
closeicon:{
    position:'absolute',
    top: 28,
    right: 15,
},






  });
  

