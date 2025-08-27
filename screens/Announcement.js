import React, { useState, useContext, useEffect } from 'react';
import {Pressable,ScrollView, Modal, ImageBackground, View, Text, StyleSheet, Dimensions, Alert, TextInput } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import HTMLView from 'react-native-htmlview';
import { useIsFocused } from "@react-navigation/native";


const Announcement = ({ route, navigation }) => {  
  const {getPost, setAcceptance} = useContext(MyContext);
  const [ThisPost, setThisPost] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [Comment, setComment] = useState(null);
  const isFocused = useIsFocused();
  //const [Accepted, setAccepted] = useState(false);
    
    const getThisPost = async ()=>{
      //console.log(route);
        let post = await getPost(route.params.postId, route.params.type);
        if(post!='error') setThisPost(post);
        else navigation.goBack();
    }
    
    const handleSubmitComment = async ()=>{
      if(!Comment) Alert.alert("Failed",'Please write something!');
      else {
        console.log('Comment posted', Comment);
        setModalVisible(false);
      }
    }

    const handleAcknowledgement = async (response)=>{
        let accepted = await setAcceptance(route.params.postId, route.params.type, response);
        if(accepted.status=='success'){
          let temp = {...ThisPost};
          temp.accepted = response;
          setThisPost(temp);
          //setAccepted(true);

        }
    }

  

      useEffect(()=>{
        if(isFocused){ 
          getThisPost();
        }
        },[isFocused]);

  return (<>
    <ScrollView showsVerticalScrollIndicator={false} style = {styles.container}>
      <View style = {styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage} />
      </View>
      <View style = {styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
        </ImageBackground>
        <Text style={styles.headerTitle}>News / Announcements</Text>
      </View>

      <View style = {styles.pagecontent}>
        
        <View style = {styles.projectsbox}>
            <View style = {styles.projectHead}>
                <Text style = {styles.projectTitle}>{ThisPost?.title}</Text>
            </View>

            <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:10}}>
              <View style={{flexDirection:'row'}}>
                <FontAwesome size={16} style={{color:'#777',marginRight:5}} name="user" />
                <Text style={{color:'#777',fontSize:13}}>{ThisPost?.user}</Text>
              </View>
              <View style={{flexDirection:'row'}}>
                <FontAwesome size={16} style={{color:'#777',marginRight:5}} name="clock-o" />
                <Text style={{color:'#777',fontSize:13}}>{ThisPost?.dated}</Text>
              </View>
            </View>

            <View style={{marginBottom:0}}>
              <HTMLView value={ThisPost?.post} stylesheet={stylesheets} />
              {/* <Text>{ThisPost?.post}</Text> */}
            </View>

            {ThisPost && ThisPost.acceptance_required?
            <Pressable style={{marginVertical:30}} onPress={()=>{
              ThisPost.accepted? null :
              Alert.alert('Acknowledgement', 'Are you agree with this Announcement?', [
                { text: "Not Agree", onPress: () => {handleAcknowledgement('No')}, style: "cancel"},
                { text: "Agree", onPress: () => {handleAcknowledgement('Yes')} }
              ])
            }}>
              <Text style={{color:'#777',fontWeight:'bold',borderTopWidth:1,borderTopColor:'#777',paddingVertical:15}}>{ThisPost.accepted?'You Acknowledged':'I Acknowledge This'}</Text>
            </Pressable>
            :null}
        </View>
      </View>

      {ThisPost?.comments_allowed && ThisPost?.comments && ThisPost?.comments.map((item)=>(
        <View key={item.id} style = {styles.projectsbox}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:10}}>
            <View style={{flexDirection:'row'}}>
              <FontAwesome size={16} style={{color:'#777',marginRight:5}} name="user" />
              <Text style={{color:'#777',fontSize:13}}>{item.user_name}</Text>
            </View>
            <View style={{flexDirection:'row'}}>
              <FontAwesome size={16} style={{color:'#777',marginRight:5}} name="clock-o" />
              <Text style={{color:'#777',fontSize:13}}>{item.dated}</Text>
            </View>
          </View>
          <View style={{marginBottom:0}}>
            <Text style={{color:'#000'}}>{item.comment}</Text>
          </View>
      </View>
      ))}

    </ScrollView>

    <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        presentationStyle='formSheet'
        onRequestClose={() => {
          // Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {/* <Text style={styles.modalText}>Write your comment below:</Text> */}
            <TextInput style={{borderWidth:1,paddingHorizontal:10,borderColor:'#ccc',marginBottom:15,borderRadius:10}} 
            placeholder='write your comment here...' onChangeText={setComment} />
              <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={handleSubmitComment}
              >
                <Text style={styles.textStyle}>Submit</Text>
              </Pressable>
              <FontAwesome
                    style={{color: '#aaa', position:'absolute',top:-10,right:-5,padding:15}}
                    name='close'
                    size={20}
                    onPress={() => setModalVisible(!modalVisible)}
                  />
              
          </View>
        </View>
      </Modal>

    {ThisPost?.comments_allowed && 
      <View style={{position:'absolute',bottom:200,right:0}}>
      <Pressable onPress={()=>{}}
      style={{paddingHorizontal:10,marginBottom:1,paddingVertical:5,backgroundColor:'#fff',borderRadius:5,borderWidth:1,borderColor:'#ddd'}}>
        <Text style={{color:'#000', textAlign:'right'}}>After Pic</Text>
      </Pressable>
      <Pressable onPress={()=>{}}
      style={{paddingHorizontal:10,marginBottom:1,paddingVertical:5,backgroundColor:'#fff',borderRadius:5,borderWidth:1,borderColor:'#ddd'}}>
        <Text style={{color:'#000', textAlign:'right'}}>Before Pic</Text>
      </Pressable>
      <Pressable onPress={()=>{setComment(null); setModalVisible(true);}}
      style={{paddingHorizontal:10,paddingVertical:5,backgroundColor:'#fff',borderRadius:5,borderWidth:1,borderColor:'#ddd'}}>
        <Text style={{color:'#000', textAlign:'right'}}>Reply</Text>
      </Pressable>
      </View>
    }

    </>
  );
}

export default Announcement;

const {height} = Dimensions.get("screen");
const height_logo = height * 0.35;

const stylesheets = StyleSheet.create({
  p:{color:'#000'},
  div:{color:'#000'}
});

const styles = StyleSheet.create({
  
container: {
  flex: 1,
  backgroundColor: '#f3f6f9',      
  width: '100%',
  paddingBottom:0,
},
pageHeader: {
    backgroundColor: '#0250d7',
    borderBottomRightRadius:15,
    borderBottomLeftRadius:15,
    paddingBottom: 80,
    width: '100%',
    height:150,
  },
bgimage:{
  resizeMode: 'cover',
  justifyContent: 'center',
  alignItems:'center',
  height:350,
  width:'100%',
},    
pagecontent:{
  marginTop:-100,
  marginLeft:20,
  marginRight:20,
  marginBottom:0,
  position:'relative',
  zIndex:10,
},

projectsbox:{
  backgroundColor:'#fff',
  padding:20,
  borderRadius:10,
  marginBottom:20,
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

  // modal css
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 22,
    width:'100%',
    zIndex:55
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2
  },
  buttonOpen: {
    backgroundColor: "#F194FF",
  },
  buttonClose: {
    backgroundColor: "#2196F3",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center"
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center"
  }

  });
  

