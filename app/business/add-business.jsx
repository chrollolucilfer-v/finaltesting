import {
  View,
  Text,
  Image,
  TouchableOpacity,
  TextInput,
  ToastAndroid,
  Alert,
  Platform,
  ActivityIndicator,
  ScrollView
} from 'react-native'
import React, { useEffect, useState } from 'react'
import { useNavigation } from 'expo-router'
import { Colors } from '../../constants/Colors';
import * as ImagePicker from 'expo-image-picker';
import RNPickerSelect from 'react-native-picker-select';
import { collection, doc, getDocs, query, setDoc } from 'firebase/firestore';
import { db, storage } from '../../configs/FirebaseConfig';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { useUser } from '@clerk/clerk-expo';

export default function AddBusiness() {

  const navigation = useNavigation();

  const [image, setImage] = useState(null);
  const [categoryList, setCategoryList] = useState([]);
  const [loading, setLoading] = useState(false);

  const { user } = useUser();

  const [name, setName] = useState();
  const [phoneNumber, setPhoneNumber] = useState();
  const [website, setWebsite] = useState();
  const [address, setAddress] = useState();
  const [about, setAbout] = useState();
  const [category, setCategory] = useState();

  useEffect(() => {
    navigation.setOptions({
      headerTitle: 'Add New Business',
      headerShown: true,
      headerBackTitle: 'Profile'
    });
    GetCategoryList();
  }, []);

  // ✅ FIXED: Handle cancel safely
  const onImagePick = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // ✅ FIXED: Proper state update
  const GetCategoryList = async () => {
    try {
      const q = query(collection(db, 'Category'));
      const snapShot = await getDocs(q);

      let temp = [];

      snapShot.forEach((doc) => {
        temp.push({
          label: doc.data().name,
          value: doc.data().name,
        });
      });

      setCategoryList(temp);

    } catch (error) {
      console.log("Category Fetch Error:", error);
    }
  };

  // ✅ FULLY FIXED upload flow
  const onAddNewBusiness = async () => {

    if (!image) {
      Alert.alert("Please select an image");
      return;
    }

    try {
      setLoading(true);

      const fileName = Date.now().toString() + ".jpg";

      const resp = await fetch(image);
      const blob = await resp.blob();

      const imageRef = ref(storage, 'business-app/' + fileName);

      // ✅ Wait upload properly
      await uploadBytes(imageRef, blob);

      const downloadUrl = await getDownloadURL(imageRef);

      await saveBusinessDetail(downloadUrl);

    } catch (error) {
      console.log("Upload Error:", error);
      Alert.alert("Error", "Something went wrong while uploading");
    } finally {
      setLoading(false);
    }
  };

  const showSuccessMessageIOS = () => {
    Alert.alert(
      'Success!',
      'New Business Added!',
      [{ text: 'OK' }],
      { cancelable: true }
    );
  };

  // ✅ FIXED: error handling added
  const saveBusinessDetail = async (imageUrl) => {
    try {
      await setDoc(doc(db, 'BusinessList', Date.now().toString()), {
        name: name,
        phoneNumber: phoneNumber,
        website: website,
        address: address,
        about: about,
        category: category,
        username: user?.fullName || '',
        userEmail: user?.primaryEmailAddress?.emailAddress || '',
        userImage: user?.imageUrl || '',
        imageUrl: imageUrl
      });

      if (Platform.OS === 'android') {
        ToastAndroid.show('New Business Added!', ToastAndroid.LONG);
      } else {
        showSuccessMessageIOS();
      }

    } catch (error) {
      console.log("Save Error:", error);
      Alert.alert("Error", "Failed to save business");
    }
  };

  return (
    <ScrollView style={{ padding: 20 }}>

      <Text style={{
        fontFamily: 'outfit-bold',
        fontSize: 25
      }}>
        Add New Business
      </Text>

      <Text style={{
        fontFamily: 'outfit',
        color: Colors.GRAY
      }}>
        Fill all details in order to add new business
      </Text>

      <TouchableOpacity
        style={{ marginTop: 20, marginRight: 240 }}
        onPress={onImagePick}
      >
        {!image ?
          <Image
            source={require('./../../assets/images/placeholder.png')}
            style={{ width: 100, height: 100 }}
          />
          :
          <Image
            source={{ uri: image }}
            style={{ width: 100, height: 100, borderRadius: 15 }}
          />
        }
      </TouchableOpacity>

      <View>
        <TextInput placeholder='Name'
          placeholderTextColor={Colors.GRAY}
          onChangeText={setName}
          style={styles.input}
        />

        <TextInput placeholder='Phone Number'
          placeholderTextColor={Colors.GRAY}
          onChangeText={setPhoneNumber}
          style={styles.input}
        />

        <TextInput placeholder='Website'
          placeholderTextColor={Colors.GRAY}
          onChangeText={setWebsite}
          style={styles.input}
        />

        <TextInput placeholder='Address'
          placeholderTextColor={Colors.GRAY}
          onChangeText={setAddress}
          style={styles.input}
        />

        <TextInput placeholder='About'
          placeholderTextColor={Colors.GRAY}
          onChangeText={setAbout}
          multiline
          numberOfLines={5}
          style={[styles.input, { height: 100 }]}
        />

        <View style={styles.input}>
          <RNPickerSelect
            onValueChange={(value) => setCategory(value)}
            items={categoryList}
          />
        </View>
      </View>

      <TouchableOpacity
        disabled={loading}
        style={{
          padding: 15,
          backgroundColor: Colors.PRIMARY,
          borderRadius: 5,
          marginTop: 20
        }}
        onPress={onAddNewBusiness}
      >
        {loading ?
          <ActivityIndicator size={'large'} color={'#fff'} /> :
          <Text style={{
            textAlign: 'center',
            fontFamily: 'outfit-medium',
            color: '#fff'
          }}>
            Add New Business
          </Text>}
      </TouchableOpacity>

    </ScrollView>
  )
}

// ✅ Cleaner styling (optional safe)
const styles = {
  input: {
    padding: 15,
    borderWidth: 1,
    borderRadius: 5,
    fontSize: 17,
    backgroundColor: '#fff',
    marginTop: 15,
    borderColor: Colors.PRIMARY,
    fontFamily: 'outfit'
  }
};