import React, { useState, useContext, useEffect } from 'react';
import {Pressable,ScrollView, Modal, ImageBackground,Button, View, Text, StyleSheet, Dimensions, Alert, TextInput,Image } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import axios from 'axios';
import { API_END_POINT } from '../includes/Constants';
import MyContext from '../includes/MyContext';
import ImagePicker from 'react-native-image-crop-picker';
import {Picker} from '@react-native-picker/picker';
import HTMLView from 'react-native-htmlview';
import { useIsFocused } from "@react-navigation/native";

const options = {
  title: 'Select Avatar',
  customButtons: [{ name: 'fb', title: 'Choose Photo from Facebook' }],
  storageOptions: {
    skipBackup: true,
    path: 'images',
  },
};
const Task = ({ route, navigation }) => {  
  const {getTask, setAcceptance,user,postComment} = useContext(MyContext);
  const [ThisPost, setThisPost] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [Comment, setComment] = useState(null);
  const[filepath, setFilepath] = useState({data:'',uri:''});
  const[fileData, setFileData] = useState('');
  const[fileUri, setFileUri] = useState('');
  const [Source, setSource] = useState('camera');
  const [Type, setType] = useState('free');
  const [Img, setImg] = useState(null);
  const isFocused = useIsFocused();


  //const [Accepted, setAccepted] = useState(false);
  const OpenCameraRoll = ()=>{
    ImagePicker.openPicker({
      width: 400,
      height: 300,
      compressImageQuality: 0.6,
      mediaType: 'photo',
      cropping: true,
      hideBottomControls:true,
      // includeBase64:true,
      // multiple: true,
      // maxFiles:4,
      // minFiles:1
    }).then(image => {
      if(image?.path){
        setImg(image);
        setStep2(true);
        //navigation.navigate('OfferGift', image);
      }
    })
    .catch(error => {});
  }

  const OpenCamera = (type)=>{
    ImagePicker.openCamera({
      width: 400,
      height: 300,
      compressImageQuality: 0.6,
      mediaType: 'photo',
      cropping: true,
      hideBottomControls:true,
      includeBase64:true,
    }).then(image => {
      console.log("image", image);
      if(image?.data){
        setImg(image);
        handleSubmit(type)
        setStep2(true);
      }
    })
    .catch(error => {});
  }

  const handleSubmit = async (imageType)=>{
    console.log(Img.mime);
    const formData = {
      'taskid':route.params.postId, 
      'image':{
        'mime':Img.mime,
        'name':"."+(Img.path.split(".").pop()),
        'base64':Img.data
      }, 
      'type':Type, 
      'imageType':imageType,
      'photos_source':Source,
    };

    try {
      const response = await axios({
        method: 'post',
        url: API_END_POINT+'task/uploadbeforeimage', 
        data: formData,
        headers: {}
      }); 
      console.log(response.data);
        if(response.data){
          Alert.alert('Image Uploaded Successfully');
          return 'success';
        } else {
          Alert.alert('FAILED', 'An error accured, please try again!');
          return 'failed';
        }
    } catch (error) {
        console.error(error);
        Alert.alert('FAILED', 'An error accured, please try again!');
        return 'error';
    }
  }
    
    const getThisPost = async ()=>{
      //console.log(route.params.postId);
        let post = await getTask(route.params.postId, route.params.type);
        if(post!='error') setThisPost(post);
        else navigation.goBack();
    }
    
    const handleSubmitComment = async ()=>{
      if(!Comment) Alert.alert("Failed",'Please write something!');
      else {
        //console.log('Comment posted', Comment);
        let post = await postComment(route.params.postId, Comment);
        getThisPost();
        setModalVisible(false);
      }
    }

    const handleAcknowledgement = async (response)=>{
        let accepted = await setAcceptance(route.params.postId, route.params.type, response);
        if(accepted=='yes'){
          let temp = {...ThisPost};
          temp.accepted = response;
          setThisPost(temp);
          //setAccepted(true);

        }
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
        getThisPost();
      }
      },[isFocused]);


  return (<>
    <ScrollView showsVerticalScrollIndicator={false} style = {styles.container}>
      <View style = {styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage} />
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
              {ThisPost?.comments_allowed && 
              <View style={{flexDirection:'row',justifyContent:'space-between',padding:15}}>
                <Pressable onPress={()=>{OpenCamera('after')}}>
                  <View style={{width: 160,height: 150,backgroundColor:'#2e73f91a',borderWidth: 1, borderColor:'#2E7CF9',borderRadius: 12,borderStyle: 'dotted'}}>
                    <FontAwesome size={60} style={{color:'#2E7CF9',width: '100%',top:'15.33%',left:'28.33%'}} name="image" />
                    <Text style={{color:'#2E7CF9',top: 30,left:'20.33%',fontFamily: 'Sofia Pro',fontStyle: 'normal',fontWeight: 'bold',fontsize: 16,lineheight: 24}}>Tap to Upload</Text>
                    <Text style={{color:'grey',top: 30,left:'3.33%',fontFamily: 'Sofia Pro',fontWeight: 'bold',fontSize: 13}}>Upload the before picture</Text>
                  </View>
                </Pressable>
                <Pressable  onPress={()=>{OpenCamera('before')}}>
                  <View style={{width: 160,height: 150,backgroundColor:'#2e73f91a',borderWidth: 1, borderColor:'#2E7CF9',borderRadius: 12,borderStyle: 'dotted'}}>
                    <FontAwesome size={60} style={{color:'#2E7CF9',width: '100%',top:'15.33%',left:'28.33%'}} name="image" />
                    <Text style={{color:'#2E7CF9',top: 30,left:'20.33%',fontFamily: 'Sofia Pro',fontStyle: 'normal',fontWeight: 'bold',fontsize: 16,lineheight: 24}}>Tap to Upload</Text>
                    <Text style={{color:'grey',top: 30,left:'5.33%',fontFamily: 'Sofia Pro',fontWeight: 'bold',fontSize: 13}}>Upload the after picture</Text>
                  </View>
                </Pressable>
              </View>
            }
            </View>
            <View style={{left:'0%',right: '0%',background: '#2E7CF9',opacity: 0.1,borderRadius: 12}}>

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
      {ThisPost?.comments_allowed && ThisPost?.comments && ThisPost?.comments.map((item)=>(
        <View key={item.id} style = {styles.projectsbox}>
          <View style={{flexDirection:'row',justifyContent:'space-between',marginBottom:10}}>
            <View style={{flexDirection:'row'}}>
              <FontAwesome size={16} style={{color:'#777',marginRight:5}} name="user" />
              <Text style={{color:'#777',fontSize:13}}>{item.user_name}</Text>
            </View>
            <View style={{flexDirection:'row'}}>
              <FontAwesome size={16} style={{color:'#777',marginRight:5}} name="clock-o" />
              <Text style={{color:'#777',fontSize:13}}>{getParsedDate(item.dated)}</Text>
            </View>
          </View>
          <View style={{marginBottom:0,width:100,backgroundColor:'#fff',height:50,padding:10}}>
            <Text style={{color:'#000'}}>{item.comment}</Text>
          </View>
      </View>
      ))}
      <Pressable onPress={()=>{setComment(null); setModalVisible(true);}}
      style={{paddingHorizontal:20,paddingVertical:5,backgroundColor:'#2E7CF9',borderRadius:5,borderWidth:1,borderColor:'#2E7CF9'}}>
        <Text style={{color:'#fff', textAlign:'center'}}>Send Reply</Text>
      </Pressable>
      

      </View>

    </ScrollView>

    <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          // Alert.alert("Modal has been closed.");
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={styles.modalText}>Your Comment:</Text>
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

   

    </>
  );
}

export default Task;

const {height} = Dimensions.get("screen");
const height_logo = height * 0.35;

const stylesheets = StyleSheet.create({
  p:{color:'gray'},
  div:{color:'gray'},
  Text:{fontFamily:'Sofia Pro'}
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
    paddingBottom: 0,
    width: '100%',
    height:0,
  },
bgimage:{
  resizeMode: 'cover',
  justifyContent: 'center',
  alignItems:'center',
  height:350,
  width:'100%',
},    
pagecontent:{
  marginTop:0,
  marginLeft:5,
  marginRight:5,
  marginBottom:0,
  position:'relative',
  zIndex:10,
},

projectsbox:{
  padding:20,
},

projectHead:{
  flexDirection: 'row',
  justifyContent: 'flex-start',
  borderBottomWidth:1,
  borderColor:'#eee',
  paddingBottom:0,
  marginBottom:0,
},
projectTitle:{
  color:'#000',
  fontSize:16,  
  fontstyle: 'normal',
  fontWeight: 'bold',
  fontSize: 16,
  lineHeight: 24,
  fontFamily: 'Sofia Pro'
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
    elevation: 5,
    backgroundColor:'#fff'
  },
  button: {
    borderRadius: 5,
    width:'100%',
    padding: 10,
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
    marginBottom: 5,
    textAlign: "left",
    color:'#000'
  }

  });
  

