import React from 'react'
import { View, Text, ActivityIndicator, Image } from 'react-native';
import * as Animatable from 'react-native-animatable';


const Loading = () => {
    return (
        <View style={{flex:1,justifyContent:'center',alignItems:'center',backgroundColor:'#0250d7'}}>
            <Animatable.Image animation="bounceInDown" delay={50} 
            style = {{width: 100,height: 100,alignSelf: 'center',marginBottom:0}} 
            source = {require("../assets/images/logo-icon.png")}/>
            <Animatable.Image animation="bounceInUp" style = {{resizeMode: 'center',width: 300,height: 80,alignSelf: 'center',marginBottom:10}} 
            source = {require("../assets/images/logo-white.png")}/>
            {/* <ActivityIndicator size="large" color='#fff' /> */}
            {/* <Text style={{color:'#fff'}}>Loading...</Text> */}
        </View>
    )
}

export default Loading
