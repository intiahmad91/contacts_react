import React, { useState, useContext, useEffect } from 'react';
import {
  Pressable,
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  ActivityIndicator,
  ScrollView
} from 'react-native';
import { useIsFocused } from "@react-navigation/native";
import MyContext from '../includes/MyContext';
import Categories from './Categories';
import CallStatus from './CallStatus';
import Footer from './Footer';

const Queued = ({ route, navigation }) => {
  const { getContactCountByDate } = useContext(MyContext);
  const [allTasks, setAllTasks] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false); // New state for navigation loader
  const [category, setCategory] = useState(null);
  const [newStatus, setNewStatus] = useState(null);
  const isFocused = useIsFocused();

  const fetchTasks = async (category, status) => {
    setIsLoading(true);
    const tasks = await getContactCountByDate(category, null, status);
    setAllTasks(tasks !== 'error' ? tasks : []);
    setIsLoading(false);
  };

  const handleCategoryChange = (value) => {
    setCategory(value);
    fetchTasks(value, newStatus);
  };

  const handleStatusChange = (value) => {
    setNewStatus(value);
    fetchTasks(category, value);
  };

  const handlePress = (item) => {
    setIsNavigating(true);
    navigation.navigate('QueuedContacts', { category, dated: item.name, status: item.status });
    setIsNavigating(false); // This should ideally be handled after navigation completes, using a callback or similar.
  };

  useEffect(() => {
    if (isFocused) {
      fetchTasks(category, newStatus);
    }
  }, [isFocused]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.pageHeader}>
          <View style={styles.headerRow}>
            <Categories route={route} navigation={navigation} onValueChange={handleCategoryChange} />
            <View style={{ marginLeft: 5 }}>
              <CallStatus route={route} navigation={navigation} onValueChange={handleStatusChange} />
            </View>
          </View>
        </View>
        <View style={styles.pagecontent}>
          {isLoading ? (
            <ActivityIndicator size="large" color="#009688" />
          ) : (
            <FlatList
              showsVerticalScrollIndicator={false}
              refreshing={isRefreshing}
              onRefresh={() => fetchTasks(category, newStatus)}
              data={allTasks}
              ListEmptyComponent={() => (
                <View style={styles.emptyListComponent}>
                  <Text style={styles.emptyListText}>No tasks to show</Text>
                </View>
              )}
              renderItem={({ item }) => (
                <Pressable onPress={() => handlePress(item)}>
                  <View style={styles.itemContainer}>
                    {isNavigating ? (
                      <ActivityIndicator size="small" color="#fff" />
                    ) : (
                      <>
                        <Text style={styles.taskName}>{item.name}</Text>
                        <Text style={styles.taskTotal}>{item.total}</Text>
                      </>
                    )}
                  </View>
                </Pressable>
              )}
              keyExtractor={(item, index) => index.toString()}
              contentContainerStyle={styles.flatListContent}
            />
          )}
        </View>
      </ScrollView>
      <Footer route={route} navigation={navigation} />
    </View>
  );
};

export default Queued;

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
rowContainer: {
  flexDirection: 'row',
  justifyContent: 'center', // You can adjust this based on your layout needs
  marginBottom: 20, // Add any additional styling as needed
  paddingLeft:40,
  marginRight:40,
  width:330,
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
  background: '#009688',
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
  color: '#009688'
},
headingbox:{
  position: 'absolute',
  width: 375,
  height: 178,
  left: 0,
  top: 0,
  background: '#009688'
},
pageHeader: {
  borderBottomRightRadius:15,
  borderBottomLeftRadius:15,
  paddingBottom: 5,
  width: '100%',
  height:100,
  padding:15,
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

itemContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  padding: 15,
  borderBottomWidth: 1,
  borderBottomColor: '#009688',
  borderRadius:25,
  marginBottom:10,
  backgroundColor:'#009688'
},

contactName: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#000',
},

contactNumber: {
  fontSize: 14,
  color: '#ffff',
},

avatar: {
  width: 50,
  height: 50,
  borderRadius: 25,
  marginRight: 15,
  backgroundColor: '#009688',
  justifyContent: 'center',
  alignItems: 'center',
},

avatarText: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#fff',
},

counterContainer: {
  backgroundColor: '#505050',
  borderRadius: 15,
  paddingVertical: 5,
  paddingHorizontal: 10,
  marginLeft: 'auto',
},
counterText: {
  fontSize: 14,
  fontWeight: 'bold',
  color: '#fff',
},
pickerContainer: {
  backgroundColor: '#f0f0f0',
  padding: 10,
  borderRadius: 10,
},
picker: {
  fontSize: 16,
  color: '#333',
},

pageHeader: {
  paddingHorizontal: 20,
  paddingVertical: 10,
  borderBottomWidth: 1,
  borderBottomColor: '#ddd',
},
headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between', // Adjusted justifyContent property
  alignItems: 'center',
},

emptyListComponent: {
  flex: 1,
  justifyContent: 'center',
  alignItems: 'center',
},
emptyListText: {
  color: '#666',
  fontSize: 16,
},
itemContainer: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  paddingHorizontal: 20,
  paddingVertical: 15,
  backgroundColor: '#80cbc4',
  borderRadius: 10,
  marginVertical: 8,
  elevation: 2,
  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowOffset: {
    width: 0,
    height: 2,
  },
},
taskName: {
  fontSize: 16,
  color: '#333',
},
taskTotal: {
  fontSize: 16,
  color: '#000', // Adjust color as needed
  fontWeight: 'bold',
},
flatListContent: {
  paddingBottom: 20, // Add extra padding at the bottom
},




  });