import React, {useState, useEffect, useRef} from 'react';
import {View, Text, TextInput} from 'react-native';

// rules possible values 
// rules={`required|plain|numeric|alphanumeric|email|minLength:4|maxLength:10|min|max|same:${password}`}

const MyInput = ({value, setValue, errors=()=>null, autoComplete=undefined, placeholder='write here...', name='', rules='', keyboardType='default', style={}, secureTextEntry}) => {
    const [Message, setMessage] = useState(null);
    const firstRun = useRef(true);

    useEffect(() => {
        if(firstRun.current)
            firstRun.current=false;
        else validate();
    }, [value])

    const validate=()=>{
        setMessage(null);
        if(rules){
            const rule = rules.split('|');
            let msg = null;
            for (var i = 0; i < rule.length; i++) {
                let a = rule[i].split(":");
                if(rule[i]=='required' && value.length==0) {
                    msg = (name? name : 'This')+" field is required";
                    break;
                }
                else if(rule[i].indexOf("minLength:")!==-1 && value.length < a[1].trim()){
                    msg = ("Minimum "+a[1]+" character(s) required");
                    break;
                }
                else if(rule[i].indexOf("maxLength:")!==-1 && value.length > a[1].trim()){
                    msg = ("Maximum "+a[1]+" character(s) allowed");
                    break;
                }
                else if(rule[i].indexOf("min:")!==-1 && value.length>0 && value < a[1]){
                    msg = ("can't write less than "+a[1]);
                    break;
                }
                else if(rule[i].indexOf("max:")!==-1 && value.length>0 && value > a[1]){
                    msg = ("can't write greater than "+a[1]);
                    break;
                }
                else if(rule[i].indexOf("same:")!==-1 && value.length>0 && value != a[1]){
                    msg = ("Value does not match");
                    break;
                }
                else if(rule[i]=="numeric" && value.length>0 && !/^[0-9\.]+$/.test(value) ){
                    msg = ("Only numeric values are allowed");
                    break;
                }
                else if(rule[i]=="alphanumeric" && value.length>0 && !/^[a-zA-Z0-9]+$/.test(value) ){
                    msg = ("Only alphanumeric values are allowed");
                    break;
                }
                else if(rule[i]=="plain" && value.length>0 && !/^[a-zA-Z0-9 \.\+\-_\?,;:\"\'!\~\&]+$/.test(value) ){
                    msg = ("Only plain text is allowed");
                    break;
                }
                else if(rule[i]=="email" && value.length>0 && !/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(value) ){
                    msg = ("not a valid email");
                    break;
                }
            }
            setMessage(msg);
            errors(msg);
        }
    }

  return (
    <View>
      <TextInput
        value={value}
        onChangeText={setValue}
        placeholder={placeholder}
        placeholderTextColor='#999'
        style={style}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoComplete={autoComplete}
      />
      {Message && <Text style={{color: 'red',textTransform:'capitalize',fontSize:11}}>{Message}</Text>}
    </View>
  );
};

export default MyInput;