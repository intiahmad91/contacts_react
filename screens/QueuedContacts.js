import React, { useState, useContext, useEffect } from 'react';
import {
  TouchableOpacity,
  ScrollView,
  FlatList,
  View,
  Text,
  StyleSheet,
  Dimensions,
  Image
} from 'react-native';
import MyContext from '../includes/MyContext';
import { useIsFocused } from "@react-navigation/native";
import Footer from './Footer';
import Categories from './Categories';
import CallStatus from './CallStatus';

const QueuedContacts = ({ route, navigation }) => {
  const { category, dated, status } = route.params;
  const { getQueuedContacts } = useContext(MyContext);
  const [allTasks, setAllTasks] = useState(null);
  const [newCategory, setNewCategory] = useState(null);
  const [newStatus, setNewStatus] = useState(null);
  const [Refreshing, setRefreshing] = useState(false);
  const isFocused = useIsFocused();

  const getMyTasks = async (category, dated, status) => {
    let tasks = await getQueuedContacts(category, dated, status);
    if (tasks !== 'error') setAllTasks(tasks);
  }

  const handleRefreshList = async (category, dated, status) => {
    setRefreshing(true);
    await getMyTasks(category, dated, status);
    setRefreshing(false);
  }

  const getParsedDate = (strDate) => {
    var strSplitDate = String(strDate).split(' ');
    var date = new Date(strSplitDate[0]);
    var dd = date.getDate();
    var mm = date.getMonth() + 1; // January is 0!

    var yyyy = date.getFullYear();
    if (dd < 10) {
      dd = '0' + dd;
    }
    if (mm < 10) {
      mm = '0' + mm;
    }
    date = dd + "/" + mm + "/" + yyyy;
    return date.toString();
  }

  const handleCategoryChange = (value) => {
    setNewCategory(value);
    getMyTasks(value, dated, status);
  }

  const handleStatusChange = (value) => {
    setNewStatus(value);
    getMyTasks(category, dated, value);
  }

  useEffect(() => {
    if (isFocused) {
      getMyTasks(category, dated, status);
    }
  }, [isFocused]);

  const renderItem = ({ item }) => {
    var callIcon = 'https://img.icons8.com/color/48/000000/phone.png';
    if (item.video) {
      callIcon = 'https://img.icons8.com/color/48/000000/video-call.png';
    }
    return (
      <TouchableOpacity onPress={() => navigation.navigate('TaskDetail', { item })}>
        <View style={styles.row}>
          <View style={[styles.avatar, { backgroundColor: item.color_code }]}>
            <Text style={styles.avatarText}>{item.title.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.nameTxt}>{item.title.charAt(0).toUpperCase() + item.title.slice(1)}</Text>
            <Text style={styles.phoneTxt}>{item.extra_field_4}</Text>
          </View>
          <View style={styles.rightContainer}>
            <Text style={styles.nameTxt}>{item.category_name}</Text>
            <Text style={styles.time}>{getParsedDate(item.created_at)}</Text>
          </View>
        </View>
      </TouchableOpacity>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <ScrollView style={{ flex: 1 }}>
        <View style={styles.pageHeader}>
          <View style={styles.headerRow}>
            <Categories route={route} navigation={navigation} onValueChange={handleCategoryChange} category={category} />
            <View style={{ marginLeft: 5 }}>
              <CallStatus route={route} navigation={navigation} onValueChange={handleStatusChange} />
            </View>
          </View>
        </View>
        <View style={styles.container}>
          <View style={styles.pageContent}>
            <FlatList
              showsVerticalScrollIndicator={false}
              refreshing={Refreshing}
              onRefresh={handleRefreshList}
              data={allTasks}
              ListEmptyComponent={() => (
                <View style={styles.items}>
                  <Text style={{ color: '#000' }}>No tasks to show</Text>
                </View>
              )}
              renderItem={renderItem}
              keyExtractor={(item, index) => item.id.toString()}
            />
          </View>
        </View>
      </ScrollView>
      <Footer route={route} navigation={navigation} />
    </View>
  );
}

export default QueuedContacts;

const { height } = Dimensions.get("screen");

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f2f5',
  },
  pageHeader: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    marginBottom: 10,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pageContent: {
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    marginVertical: 8,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 25,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#fff',
  },
  infoContainer: {
    flex: 1,
    marginRight: 10,
  },
  nameTxt: {
    fontWeight: '600',
    color: '#222',
    fontSize: 16,
  },
  phoneTxt: {
    color: '#777',
    fontSize: 14,
  },
  rightContainer: {
    alignItems: 'center',
  },
  time: {
    fontWeight: '400',
    color: '#666',
    fontSize: 14,
    marginTop: 5,
  },
  icon: {
    height: 24,
    width: 24,
  },
  items: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 100,
  }
});
