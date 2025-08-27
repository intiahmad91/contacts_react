/* eslint-disable react-native/no-inline-styles */
import React, { useEffect, useContext, useState } from 'react';
import {
  SafeAreaView,
  Image,
  View,
  TouchableOpacity,
  Text,
  Platform,
  NativeModules,
  PermissionsAndroid
} from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import {NavigationContainer} from '@react-navigation/native';
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerItem,
} from '@react-navigation/drawer';
import * as Animatable from 'react-native-animatable';

import Dashboard from './screens/Dashboard';
import Login from './screens/Login';
// import Signup from './screens/Signup';
import Forgot from './screens/Forgot';
import UpdatePassword from './screens/UpdatePassword';
import MyContext from './includes/MyContext';
import Loading from './screens/Loading';
import UpdateProfile from './screens/UpdateProfile';
import Notifications from './screens/Notifications';
import Announcements from './screens/Announcements';
import Post from './screens/Post';
import Learning from './screens/Learning';
import Tasks from './screens/Tasks';
import Payroll from './screens/Payroll';
import Task from './screens/Task';
import ChatHome from './screens/ChatHome';
import ChatStart from './screens/ChatStart';
import MyTasks from './screens/MyTasks';
import FollowUps from './screens/FollowUps';
import Meeting from './screens/Meeting';
import MeetingDone from './screens/MeetingDone';
import UnitSelectionEOI from './screens/UnitSelectionEOI';
import DownPaySPAMOU from './screens/DownPaySPAMOU';
import Queued from './screens/Queued';
import Contacts from './screens/Contacts';
import TaskDetail from './screens/TaskDetail';
import HistoryDetail from './screens/HistoryDetail';
import AddContact from './screens/AddContact';
import QueuedContacts from './screens/QueuedContacts';
import Schedule from './screens/Schedule';
import Recent from './screens/Recent';
import CallLog from 'react-native-call-log';
import CallAnalytics from './screens/CallAnalytics';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import Maps from './screens/Maps';
// import Maps from './screens/Maps';

const Drawer = createDrawerNavigator();

const App = () => {
  const {user, checked, logout, setLogs} = useContext(MyContext);
  const [show, setShow] = useState(false);
  const [log, setLog] = useState([]);

  useEffect(() => {
    const interval = setInterval(async () => {
      // Check permission and fetch call logs
      const granted = await requestCallLogPermission();
      if (granted) {
        const callLogs = await fetchCallLogs();
        if (!isEqual(callLogs, log)) {
          // Send request to server only if call logs have changed
          sendLogsToServer(callLogs);
          setLog(callLogs);
          // Store the updated call logs in AsyncStorage
          storeCallLogs(callLogs);
        }
      }
    }, 5000);

    // Clear the interval to avoid memory leaks
    return () => clearInterval(interval);
  }, [log]);

  useEffect(() => {
    // Load call logs from AsyncStorage on component mount
    loadCallLogsFromStorage();
  }, []);

  const requestCallLogPermission = async () => {
    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_CALL_LOG,
        {
          title: 'Call Log',
          message: 'Access your call logs',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        return true;
      } else {
        console.log('Call Log permission denied');
        return false;
      }
    } catch (error) {
      console.error('Error requesting call log permission:', error);
      return false;
    }
  };

  const fetchCallLogs = async () => {
    try {
      // Fetch call logs
      const callLogs = await CallLog.load(20); // Load call logs
      return callLogs;
      // Process the call logs as needed
    } catch (error) {
      console.error('Error fetching call logs:', error);
    }
  };


  const isEqual = (array1, array2) => {
    if (array1.length !== array2.length) return false;
    for (let i = 0; i < array1.length; i++) {
      if (JSON.stringify(array1[i]) !== JSON.stringify(array2[i])) return false;
    }
    return true;
  };

  const sendLogsToServer = async (logs) => {
    try {
      await setLogs(logs);
      // Process the call logs as needed
    } catch (error) {
      console.error('Error fetching call logs:', error);
    }
  };

  const storeCallLogs = async (callLogs) => {
    try {
      await AsyncStorage.setItem('callLogs', JSON.stringify(callLogs));
    } catch (error) {
      console.error('Error storing call logs:', error);
    }
  };

  const loadCallLogsFromStorage = async () => {
    try {
      const storedLogs = await AsyncStorage.getItem('callLogs');
      if (storedLogs) {
        setLog(JSON.parse(storedLogs));
      }
    } catch (error) {
      console.error('Error loading call logs from storage:', error);
    }
  };





  return (
    <NavigationContainer>
      <Drawer.Navigator
        screenOptions={({navigation, route}) => ({
          presentation: Platform.OS=='ios'? 'modal': 'card',
          headerTitleAlign: 'center',
          headerTransparent: false,
          headerTintColor: 'white',
          headerStyle: {backgroundColor: '#009688'},
          headerTitleStyle: {fontSize:16},
          headerRight: () => (
          <TouchableOpacity onPress={()=>navigation.toggleDrawer()}>
            <FontAwesome
              style={{color: '#fff', marginRight: 18}}
              name="align-justify"
              size={18}
            />
          </TouchableOpacity>),
          headerLeft: () => (
            <View style={{position: 'relative'}}>
              {route.name !== 'Home' ? (
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <FontAwesome
                    style={{color: '#fff', marginLeft: 20}}
                    name="reply"
                    size={20}
                  />
                </TouchableOpacity>
              ) : (
                <>
                  <FontAwesome
                    style={{color: 'white', marginLeft: 0,paddingHorizontal:15}}
                    name={show ? 'close' : 'user'}
                    size={25}
                    onPress={() => setShow(!show)}
                  />
                  {show && (
                    <Animatable.View
                      animation="flipInX"
                      style={{
                        position: 'absolute',
                        top: 30,
                        left: 16,
                        backgroundColor: '#fff',
                        padding: 15,
                        width: 200,
                        borderRadius: 10,
                        borderWidth: 0.5,
                      }}>
                      <TouchableOpacity
                        style={{marginBottom: 15, flexDirection: 'row'}}>
                        <FontAwesome
                          style={{color: '#0250d7', marginRight: 18}}
                          name="user"
                          size={18}
                        />
                        <Text style={{color: '#000'}}>{user.user.first_name}</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={{marginBottom: 15, flexDirection: 'row'}}
                        onPress={() => {
                          setShow(false);
                          navigation.navigate('UpdatePassword');
                        }}>
                        <FontAwesome
                          style={{color: '#0250d7', marginRight: 10}}
                          name="window-restore"
                          size={18}
                        />
                        <Text style={{color: '#000'}}>Update Password</Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={{flexDirection: 'row'}}
                        onPress={() => {
                          setShow(false);
                          logout();
                        }}>
                        <FontAwesome
                          style={{color: '#0250d7', marginRight: 7}}
                          name="sign-out"
                          size={20}
                        />
                        <Text style={{color: '#000'}}>Logout</Text>
                      </TouchableOpacity>
                    </Animatable.View>
                  )}
                </>
              )}
            </View>
          ),
          drawerActiveBackgroundColor: '#009688',
          drawerActiveTintColor: '#fff',
          drawerInactiveTintColor: '#fff',
          drawerItemStyle: {
            marginVertical: 5,
            borderBottomWidth: 1,
            borderColor: 'gray',
          },
        })}
        drawerContent={props => {
          return (
            <SafeAreaView style={{flex: 1, backgroundColor: '#009688'}}>
              <Image
                style={{marginTop:20, width: 50, height: 50, alignSelf: 'center', resizeMode:'center'}}
                source={require('./assets/images/logo-icon.png')}
              />
              <Image
                style={{marginTop:-10, width: 150, height: 60, alignSelf: 'center', resizeMode:'center'}}
                source={require('./assets/images/logo-white.png')}
              />
              <DrawerContentScrollView {...props}>
                <DrawerItemList {...props} />
                <DrawerItem
                  labelStyle={{color: '#fff'}}
                  label="Logout"
                  icon={() => (
                    <FontAwesome
                      style={{color: '#fff'}}
                      size={20}
                      name="sign-out"
                    />
                  )}
                  onPress={() => {
                    props.navigation.closeDrawer();
                    logout();
                  }}
                />
              </DrawerContentScrollView>
            </SafeAreaView>
          );
        }}
        backBehavior="history">
        {!user ? (
          <>
            <Drawer.Screen
              name="Login"
              component={Login}
              options={{
                headerShown: false,
                swipeEnabled: false,
                drawerIcon: () => (
                  <FontAwesome
                    name="sign-in"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('Login')}
                  />
                ),
              }}
            />
            {/* <Drawer.Screen name="Signup" component={Signup} options={{headerShown: false, swipeEnabled:false,drawerIcon:()=><FontAwesome name="user-plus" style={{color:'white'}} size={20} onPress={()=>navigation.navigate('Login')} /> }} /> */}
            <Drawer.Screen
              name="Forgot"
              component={Forgot}
              options={{
                headerShown: false,
                swipeEnabled: false,
                drawerIcon: () => (
                  <FontAwesome
                    name="user-plus"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('Login')}
                  />
                ),
              }}
            />
          </>
        ) : (
          <>
            <Drawer.Screen
              name="Home"
              component={Dashboard}
              options={{
                title: 'Dashboard',
                drawerIcon: () => (
                  <FontAwesome
                    name="home"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('Login')}
                  />
                ),
              }}
            />
            <Drawer.Screen
              name="CallAnalytics"
              component={CallAnalytics}
              options={{
                title: 'CallAnalytics',
                drawerIcon: () => (
                  <FontAwesome
                    name="bar-chart"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('CallAnalytics')}
                  />
                ),
              }}
            />

            <Drawer.Screen
              name="AddContact"
              component={AddContact}
              options={{
                title: 'Add Contact',
                drawerIcon: () => (
                  <FontAwesome
                    name="plus"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('AddContact')}
                  />
                ),
              }}
            />

            <Drawer.Screen
              name="Contacts"
              component={Contacts}
              options={{
                title: 'Contacts',
                drawerIcon: () => (
                  <FontAwesome
                    name="address-book"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('Contacts')}
                  />
                ),
              }}
            />
            <Drawer.Screen
              name="Recent"
              component={Recent}
              options={{
                title: 'Call History',
                drawerIcon: () => (
                  <FontAwesome
                    name="address-book"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('Recent')}
                  />
                ),
              }}
            />
            <Drawer.Screen
              name="Queued"
              component={Queued}
              options={{
                title: 'Queued Contacts',
                drawerIcon: () => (
                  <FontAwesome
                    name="address-book"
                    style={{color: 'white'}}
                    size={20}
                    onPress={() => navigation.navigate('Queued')}
                  />
                ),
              }}
            />
            <Drawer.Screen
              name="QueuedContacts"
              component={QueuedContacts}
              options={() => ({
                drawerItemStyle: { display:'none' },
                 headerTitleStyle:{fontSize:14},
                 drawerIcon: () => (
                   <FontAwesome
                     name="send"
                     style={{color: 'white'}}
                     size={20}
                     onPress={() => navigation.navigate('QueuedContacts')}
                   />
                 ),
               })}
            />
            <Drawer.Screen
              name="Schedule"
              component={Schedule}
              options={() => ({
                 headerTitleStyle:{fontSize:14},
                 title: 'Events',
                 drawerIcon: () => (
                   <FontAwesome
                     name="send"
                     style={{color: 'white'}}
                     size={20}
                     onPress={() => navigation.navigate('Schedule')}
                   />
                 ),
               })}
            />

        

            <Drawer.Screen
              name="UpdateProfile"
              component={UpdateProfile}
              options={{
                title: 'Update Profile',
                drawerIcon: () => (
                  <FontAwesome
                    name="user"
                    style={{color: 'white'}}
                    size={22}
                    onPress={() => navigation.navigate('UpdateProfile')}
                  />
                ),
              }}
            />
            <Drawer.Screen
              name="TaskDetail"
              component={TaskDetail}
              options={{
                title: 'Contact Detail',
                drawerItemStyle: { display:'none' },
                headerTitleStyle:{fontSize:0},
                drawerIcon: () => (
                  <FontAwesome
                    name="user"
                    style={{color: 'white'}}
                    size={22}
                    onPress={() => navigation.navigate('TaskDetail')}
                  />
                ),
              }}
            />
            <Drawer.Screen
              name="HistoryDetail"
              component={HistoryDetail}
              options={{
                title: 'Log Detail',
                drawerItemStyle: { display:'none' },
                drawerIcon: () => (
                  <FontAwesome
                    name="user"
                    style={{color: 'white'}}
                    size={22}
                    onPress={() => navigation.navigate('HistoryDetail')}
                  />
                ),
              }}
            />
           
           <Drawer.Screen
             name="ChatStart"
             component={ChatStart}
             options={({route}) => ({
              drawerItemStyle: { display:'none' },
               title: route.params?.user_name?.toUpperCase(),
               headerTitleStyle:{fontSize:14},
               drawerIcon: () => (
                 <FontAwesome
                   name="send"
                   style={{color: 'white'}}
                   size={20}
                   onPress={() => navigation.navigate('ChatStart')}
                 />
               ),
             })}
           />

           <Drawer.Screen
             name="Post"
             component={Post}
             options={({route}) => ({
              drawerItemStyle: { display:'none' },
               title: route.params?.type?.toUpperCase(),
               drawerIcon: () => (
                 <FontAwesome
                   name="list"
                   style={{color: 'white'}}
                   size={20}
                   onPress={() => navigation.navigate('Post')}
                 />
               ),
             })}
           />

          <Drawer.Screen
             name="Announcement"
             component={Post}
             options={({route}) => ({
              drawerItemStyle: { display:'none' },
               title: route.params?.type?.toUpperCase(),
               drawerIcon: () => (
                 <FontAwesome
                   name="list"
                   style={{color: 'white'}}
                   size={20}
                   onPress={() => navigation.navigate('Announcement')}
                 />
               ),
             })}
           />

           <Drawer.Screen
             name="Task"
             component={Task}
             options={({route}) => ({
              drawerItemStyle: { display:'none' },
               title: route.params?.type?.toUpperCase(),
               drawerIcon: () => (
                 <FontAwesome
                   name="list"
                   style={{color: 'white'}}
                   size={20}
                   onPress={() => navigation.navigate('Task')}
                 />
               ),
             })}
           />

            <Drawer.Screen
              name="UpdatePassword"
              component={UpdatePassword}
              options={{
                title: 'Update Password',
                drawerIcon: () => (
                  <FontAwesome
                    name="window-restore"
                    style={{color: 'white'}}
                    size={16}
                    onPress={() => navigation.navigate('UpdatePassword')}
                  />
                ),
              }}
            />


          </>
        )}
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default App;
