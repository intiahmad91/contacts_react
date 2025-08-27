import React, { useContext, useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import MyContext from '../includes/MyContext';
import Footer from './Footer';
import { useIsFocused } from "@react-navigation/native";
import Ionicons from 'react-native-vector-icons/Ionicons';

const HistoryDetail = ({ route, navigation }) => {
  const { item } = route.params;
  const scrollViewRef = useRef();
  const { getContactLog } = useContext(MyContext);
  const [callLogs, setCallLogs] = useState([]);
  const isFocused = useIsFocused();

  const fetchCategories = async (itemId) => {
    let data = await getContactLog(itemId);
    if (data !== 'error') {
      setCallLogs(data);
      console.log(data);
    } else {
      navigation.goBack();
    }
  };

  useEffect(() => {
    if (isFocused) {
      fetchCategories(item.id);
    }
  }, [isFocused, item]);

  const getCallTypeStyle = (type) => {
    switch (type) {
      case 'INCOMING':
        return styles.incoming;
      case 'OUTGOING':
        return styles.outgoing;
      case 'MISSED':
        return styles.missed;
      case 'UNKNOWN':
        return styles.neverAttended;
      default:
        return styles.defaultType;
    }
  };

  const getCallTypeIcon = (type) => {
    switch (type) {
      case 'INCOMING':
        return 'call';
      case 'OUTGOING':
        return 'call';
      case 'MISSED':
      case 'UNKNOWN':
        return 'call';
      default:
        return 'call';
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{item.title} {item.extra_field_1}</Text>
      </View>
      <ScrollView style={styles.content} ref={scrollViewRef}>
        {callLogs.map(log => (
          <View key={log.id} style={[styles.callLogItem, getCallTypeStyle(log.type)]}>
            <Ionicons name={getCallTypeIcon(log.type)} size={24} color="#666" style={styles.callTypeIcon} />
            <View style={styles.details}>
              <Text style={styles.typeText}>{log.type}</Text>
              <Text style={styles.timeText}>{log.time}</Text>
              <Text style={styles.durationText}>{log.duration} sec</Text>
            </View>
          </View>
        ))}
      </ScrollView>
      <Footer route={route} navigation={navigation} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#f9f9f9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#009688',
  },
  content: {
    flex: 1,
    paddingHorizontal: 10,
  },
  callLogItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    borderLeftWidth: 5,
  },
  details: {
    flex: 1,
    marginLeft: 10,
  },
  typeText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  timeText: {
    fontSize: 14,
    color: '#666',
  },
  durationText: {
    fontSize: 14,
    color: '#666',
  },
  callTypeIcon: {
    marginLeft: 20,
  },
  incoming: {
    backgroundColor: '#f0f8ff',
    borderLeftColor: '#4caf50',
  },
  outgoing: {
    backgroundColor: '#f0fff0',
    borderLeftColor: '#2196f3',
  },
  missed: {
    backgroundColor: '#fff0f5',
    borderLeftColor: '#ff9800',
  },
  neverAttended: {
    backgroundColor: '#faf0e6',
    borderLeftColor: '#f44336',
  },
  defaultType: {
    backgroundColor: '#fff',
    borderLeftColor: '#ddd',
  },
});

export default HistoryDetail;
