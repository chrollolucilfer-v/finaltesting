import { View, Text, Image, TouchableOpacity, Alert, Platform, ToastAndroid } from 'react-native'
import React from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '../../configs/FirebaseConfig';
import { useUser } from '@clerk/clerk-expo';

export default function Intro({ business }) {

    const router = useRouter();
    const { user } = useUser();

    const OnDelete = () => {
        Alert.alert(
            'Delete Business',
            'Are you sure you want to delete this business?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: deleteBusiness
                }
            ]
        );
    };

    const showSuccessMessageIOS = () => {
        Alert.alert(
            'Success',
            'Business Deleted Successfully!',
            [{ text: 'OK' }],
            { cancelable: true }
        );
    };

    const deleteBusiness = async () => {
        try {
            if (!business?.id) return;

            await deleteDoc(doc(db, 'BusinessList', business.id));

            if (Platform.OS === 'android') {
                ToastAndroid.show('Business Deleted!', ToastAndroid.LONG);
            } else {
                showSuccessMessageIOS();
            }

            router.back();

        } catch (error) {
            console.log("Delete error:", error);
            Alert.alert("Error", "Failed to delete business");
        }
    };

    return (
        <View>

            {/* Top Buttons */}
            <View style={{
                position: 'absolute',
                zIndex: 10,
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: '100%',
                padding: 20,
                marginTop: 30
            }}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back-circle" size={40} color="white" />
                </TouchableOpacity>

                <Ionicons name="heart-outline" size={40} color="white" />
            </View>

            {/* Business Image */}
            <Image
                source={
                    business?.imageUrl
                        ? { uri: business.imageUrl }
                        : require('./../../assets/images/placeholder.png') // fallback
                }
                style={{
                    width: '100%',
                    height: 340,
                }}
            />

            {/* Business Info */}
            <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                padding: 20,
                marginTop: -20,
                backgroundColor: '#fff',
                borderTopLeftRadius: 25,
                borderTopRightRadius: 25,
            }}>

                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontSize: 26,
                        fontFamily: 'outfit-bold'
                    }}>
                        {business?.name || "Business"}
                    </Text>

                    <Text style={{
                        fontFamily: 'outfit',
                        fontSize: 18
                    }}>
                        {business?.address || "No address available"}
                    </Text>
                </View>

                {/* Delete Button (only for owner) */}
                {user?.primaryEmailAddress?.emailAddress === business?.userEmail && (
                    <TouchableOpacity onPress={OnDelete}>
                        <Ionicons name='trash' size={24} color="red" />
                    </TouchableOpacity>
                )}

            </View>
        </View>
    )
}