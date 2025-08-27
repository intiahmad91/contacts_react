import React, { useState, useContext, useEffect } from 'react';
import {Pressable, Image, ImageBackground, FlatList, View, Text, StyleSheet, Dimensions, ActivityIndicator, Alert, TextInput } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';

const ChatStart = ({ route, navigation }) => {  
  const {getChat} = useContext(MyContext);

  const [allChat, setAllChat] = useState(null);
  const [Unread, setUnread] = useState(new Date().getTime());
  const [Message, setMessage] = useState(null);
  const [Refreshing, setRefreshing] = useState(false);
    
    const getMyChat = async ()=>{
        let chat = await getChat(route.params);
        if(chat!='error') setAllChat(chat);
        else navigation.goBack();
    }


    const handleRefreshList=async()=>{
        setRefreshing(true);
        await getMyChat();
        setRefreshing(false);
    }
    const handleSendMessage=async()=>{
        console.log(Message);
        setMessage(null);
        //setUnread(new Date().getTime());
    }

    useEffect(()=>{
        getMyChat();
      },[]);

  return (
    <View style = {styles.container}>
     <View style = {styles.pageHeader}>      
      <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
      </ImageBackground>
      </View>

      <View style = {styles.pagecontent}>
        <View style = {styles.projectsbox}>

            <View style={{marginBottom:10,flexDirection:'column-reverse'}}>
            {allChat? 
            <FlatList showsVerticalScrollIndicator={false} inverted={false}
                // extraData={Unread}
                initialScrollIndex={allChat.chat.length - 1}
                refreshing={Refreshing}
                onRefresh={handleRefreshList}
                data={allChat.chat}
                ListEmptyComponent={()=>(
                    <View style = {styles.items}>
                        <Text style={{color:'#000'}}>Be the first to start chat</Text>
                    </View>
                )}
                renderItem={({item})=>(
                    <Pressable onPress={() => {}}>
                        <View style = {{flexDirection: Math.random()>0.5?'row':'row-reverse',paddingBottom:10,marginBottom:10,borderBottomColor:'#eee',borderBottomWidth:1}}>
                            <Image source={require('../assets/images/staff.jpg')} style = {{ height: 50, width: 50, borderRadius:25 }} />
                            <View style={{marginHorizontal:15,paddingTop:8}}>
                                <Text style={{fontSize:13,color:'#000' }}>{item.message}</Text>
                            </View>
                        </View>
                    </Pressable>
                )}
                keyExtractor={(item,index) => index}
            /> : <ActivityIndicator size="large" color='#fff' />
            }
            </View>
 
        </View>
      </View>

      <View style={{borderTopColor:'#ddd',backgroundColor:'#fff',borderWidth:1,position:'absolute',bottom:0,right:0,width:'100%'}}>
          <TextInput placeholder='write message here' value={Message} onChangeText={setMessage} />
          <FontAwesome
                   name="send"
                   style={{color: '#0250d7', position:'absolute',bottom:0,right:0,padding:15}}
                   size={20}
                   onPress={handleSendMessage}
                 />
      </View>
    </View>
  );
}

export default ChatStart;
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
    height:150,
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
  marginTop:-120,
  marginLeft:20,
  marginRight:20,
  marginBottom:30,
  position:'relative',

},
projectsbox:{
    backgroundColor:'#fff',
    padding:20,
    borderRadius:10,
    marginBottom:150,
    shadowColor: "#444",
    shadowOpacity: 0.30,
    shadowRadius: 1,
    elevation: 5,
    width:'100%',
  },
  
projectHead:{
    flexDirection: 'row',
    justifyContent: 'flex-start',
    borderBottomWidth:1,
    borderColor:'#eee',
    paddingBottom:0,
    marginBottom:0,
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
  

