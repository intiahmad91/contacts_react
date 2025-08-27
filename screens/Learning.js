import React, { useState, useContext, useEffect } from 'react';
import {Pressable, TouchableOpacity, ScrollView, ImageBackground, FlatList, View, Text, StyleSheet, Dimensions, ActivityIndicator, Alert } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import MyContext from '../includes/MyContext';
import { useIsFocused } from "@react-navigation/native";
import { Avatar, Button, Card, Title, Paragraph } from 'react-native-paper';
const LeftContent = props => <Avatar.Icon {...props} icon="folder" />
const Learning = ({ route, navigation }) => {  
  const {getLearning, getCategories, setRead} = useContext(MyContext);

  

  const [allLearning, setAllLearning] = useState(null);
  const [allCategories, setAllCategories] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);
  const [Unread, setUnread] = useState(new Date().getTime());
  const [Refreshing, setRefreshing] = useState(false);
  const isFocused = useIsFocused();
    
    const getMyLearning = async ()=>{
        let learning = await getLearning();
        if(learning!='error') setAllLearning(learning);
        else navigation.goBack();
    }
    const getMyCategories = async ()=>{
        let categories = await getCategories();
        if(categories!='error') setAllCategories(categories);
        else navigation.goBack();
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
    
    const updateRead = async (id, read)=>{
        await setRead(id, !read);
        let upNotify = allLearning;
        let f = upNotify.list.findIndex(item=> item.id==id);
        upNotify.list[f].read = !read;
        setAllLearning(upNotify);
        setUnread(new Date().getTime());
        navigation.navigate('Post', {'postId':id, 'type':'learning'});
    }

    const handleRefreshList=async()=>{
        setRefreshing(true);
        await getMyLearning();
        setRefreshing(false);
    }


      useEffect(()=>{
        if(isFocused){ 
          getMyLearning();
          getMyCategories();
        }
        },[isFocused]);  

  return (
    <View style = {styles.container}>
      <View style = {styles.pageHeader}>      
        <ImageBackground source={require("../assets/images/bg-circle.png")} style={styles.bgimage}>
        </ImageBackground>
      </View>

      <View style={{height:30,marginTop:5}}>
      <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={{...styles.pill,backgroundColor: !activeCategory?'#ff8000':'#fff'}} onPress={() => setActiveCategory(null)}>
            <Text style={{fontSize:14,fontWeight:'bold',color: !activeCategory?'#fff':'#000'}}>All</Text>
          </TouchableOpacity>
        {allCategories && allCategories.map((item)=>(
          <TouchableOpacity key={item.id} style={{...styles.pill,backgroundColor: activeCategory?.id==item.id?'#ff8000':'#fff'}} onPress={() => setActiveCategory(item)}>
            <Text style={{fontSize:14,fontWeight:'bold',color: activeCategory?.id==item.id?'#fff':'#000'}}>{item.name}</Text>
          </TouchableOpacity>
        ))}
        
      </ScrollView>
      </View>

      <View style = {styles.pagecontent}>
        <View style = {styles.projectsbox}>
            <View style = {styles.projectHead}>
                <Text style = {styles.projectTitle}>{activeCategory?'Learning '+activeCategory.name:'Learning Management'}</Text>
            </View>

            <View style={{marginBottom:50}}>
            
            <FlatList showsVerticalScrollIndicator={false}
                extraData={activeCategory}
                refreshing={Refreshing}
                onRefresh={handleRefreshList}
                data={activeCategory?allLearning.list.filter((fl)=>fl.category_id==activeCategory.id):allLearning?.list}
                ListEmptyComponent={()=>(
                    <View style = {styles.items}>
                        <Text style={{color:'#000'}}>No learning topics to show</Text>
                    </View>
                )}
                renderItem={({item})=>(
                    <Pressable onPress={() => updateRead(item.id, item.read)}>
                        <Card>
                          <Card.Cover style={{borderTopStartRadius:30,borderTopEndRadius:30}} source={{ uri: item.image }} />
                          <Card.Content>
                            <Title style={{fontSize:14}}>{item.message}    <Text style={{fontSize:14}}>{getParsedDate(item.dated)}</Text></Title>
                            <Paragraph>{item.description}  </Paragraph>   
                          </Card.Content>
                        </Card>
                       
                    </Pressable>
                )}
                keyExtractor={(item,index) => item.id}
            />
            </View>
 
        </View>
      </View>
    </View>
  );
}

export default Learning;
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
      position: 'absolute',
      background: '#0250D8',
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
  
  
  
  
  
  
    });