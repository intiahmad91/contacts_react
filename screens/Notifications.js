import React, { useState, useContext, useEffect } from 'react';
import {Pressable, ImageBackground, FlatList, View, Text, StyleSheet, Dimensions, ActivityIndicator, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';

const Notifications = ({ route, navigation }) => {  
  const {getNotifications, setRead} = useContext(MyContext);

  const [allNotifications, setAllNotifications] = useState(null);
  const [Unread, setUnread] = useState(new Date().getTime());
  const [Refreshing, setRefreshing] = useState(false);
    
    const getMyNotifications = async ()=>{
        let notifications = await getNotifications();
        console.log(notifications);
        if(notifications!='error') setAllNotifications(notifications);
        else navigation.goBack();
    }
    const updateRead = async (id, read)=>{
        await setRead(id, !read);
        let upNotify = allNotifications;
        let f = upNotify.list.findIndex(item=> item.id==id);
        upNotify.list[f].read = !read;
        setAllNotifications(upNotify);
        setUnread(new Date().getTime());
    }

    const handleRefreshList=async()=>{
        setRefreshing(true);
        await getMyNotifications();
        setRefreshing(false);
    }

    useEffect(()=>{
        getMyNotifications();
      },[]);

  return (
    <View style = {styles.container}>
     <View style = {styles.pageHeader}>      
      <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
      </ImageBackground>
      </View>

      <View style = {styles.pagecontent}>
        <View style = {styles.projectsbox}>
            <View style = {styles.projectHead}>
                <Text style = {styles.projectTitle}>My Notifications / History</Text>
            </View>

            <View style={{marginBottom:100}}>
            {allNotifications? 
            <FlatList showsVerticalScrollIndicator={false}
                extraData={Unread}
                refreshing={Refreshing}
                onRefresh={handleRefreshList}
                data={allNotifications.list}
                ListEmptyComponent={()=>(
                    <View style = {styles.items}>
                        <Text style={{color:'#000'}}>No notifications to show</Text>
                    </View>
                )}
                renderItem={({item})=>(
                    <Pressable onPress={() => updateRead(item.id, item.read)}>
                        <View style = {{...styles.items}}>
                            <Text style={{fontWeight: item.read?'normal':'bold',width:'93%',color:'#000'}}>{item.message}</Text>
                            <Text style={{fontSize:9,color:'#000' }}>{item.dated}</Text>
                            <View style={styles.closeicon}>
                                <FontAwesome style={{fontSize:25,color:item.read?"#eee":"#bbb"}} name={item.read?"envelope-open":"envelope"} />
                            </View>
                        </View>
                    </Pressable>
                )}
                keyExtractor={(item,index) => item.id}
            /> : <ActivityIndicator size="large" color='#fff' />
            }
            </View>
 
        </View>
      </View>
    </View>
  );
}

export default Notifications;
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
  marginLeft:2,
  marginRight:2,
  marginBottom:80,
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
  color:'#0176c6',
  fontSize:24,  
},
items:{
    padding: 15,
    borderColor:'#ddd',
    borderWidth: 1,
    marginBottom:15,
    position:'relative',
    borderRadius:5
},
closeicon:{
    position:'absolute',
    top: 15,
    right: 15,
},






  });
  

